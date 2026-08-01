package fr.achabitation.mobile

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListScope
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material3.AssistChip
import androidx.compose.material3.Button
import androidx.compose.material3.lightColorScheme
import androidx.compose.material3.rememberDrawerState
import androidx.compose.material3.NavigationDrawerItem
import androidx.compose.material3.ModalNavigationDrawer
import androidx.compose.material3.ModalDrawerSheet
import androidx.compose.material3.ElevatedCard
import androidx.compose.material3.DrawerValue
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Checkbox
import androidx.compose.material3.Divider
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.ScrollableTabRow
import androidx.compose.material3.Tab
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import kotlinx.coroutines.launch
import java.text.NumberFormat
import java.util.Locale

@Composable
fun TripDetailScreen(vm: MainViewModel) {
    val state = vm.state
    LazyColumn(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(14.dp)) {
        item { StatusMessages(state, vm::clearMessage) }
        item { TripSectionSwitcher(state.selectedTab, vm::setTab) }
        when (state.selectedTab) {
            TripTab.Overview -> overviewContent(vm, this)
            TripTab.Persons -> personsContent(vm, this)
            TripTab.Expenses -> expensesContent(vm, this)
            TripTab.Summary -> summaryContent(vm, this)
            TripTab.Invitations -> invitationsContent(vm, this)
            TripTab.Audit -> auditContent(vm, this)
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun TripSectionSwitcher(selected: TripTab, onSelect: (TripTab) -> Unit) {
    val tabs = TripTab.values()
    ScrollableTabRow(
        selectedTabIndex = tabs.indexOf(selected),
        edgePadding = 0.dp,
        divider = {}
    ) {
        tabs.forEach { tab ->
            Tab(
                selected = selected == tab,
                onClick = { onSelect(tab) },
                text = { Text(tab.label) }
            )
        }
    }
}

fun overviewContent(vm: MainViewModel, scope: LazyListScope) = with(scope) {
    val state = vm.state
    item { DashboardStatsCard(state) }
    item { TripConstraintsCard(vm) }
}

@Composable
fun DashboardStatsCard(state: AppUiState) {
    val trip = state.selectedTrip ?: return
    ElevatedCard(modifier = Modifier.fillMaxWidth()) {
        Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Text("Vue d’ensemble", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
            Text("${dateFr(trip.startDate)} → ${dateFr(trip.endDate)} · ${trip.referenceCurrency}", style = MaterialTheme.typography.bodySmall)
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                MetricBox("Participant·es", state.persons.count { it.active }.toString(), Modifier.weight(1f))
                MetricBox("Dépenses", state.expenses.size.toString(), Modifier.weight(1f))
            }
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                MetricBox("Total payé", money(totalExpenses(state), trip.referenceCurrency), Modifier.weight(1f))
                MetricBox("Remboursements", (state.summary?.settlements?.size ?: 0).toString(), Modifier.weight(1f))
            }
        }
    }
}

@Composable
fun MetricBox(label: String, value: String, modifier: Modifier = Modifier) {
    ElevatedCard(modifier = modifier, colors = CardDefaults.elevatedCardColors(containerColor = MaterialTheme.colorScheme.secondaryContainer)) {
        Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
            Text(label, style = MaterialTheme.typography.bodySmall)
            Text(value, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
        }
    }
}

@Composable
fun TripConstraintsCard(vm: MainViewModel) {
    val trip = vm.state.selectedTrip ?: return
    var newConstraint by remember(trip.id) { mutableStateOf("") }
    val constraints = trip.customConstraints.toList().sortedWith(String.CASE_INSENSITIVE_ORDER)

    ElevatedCard(modifier = Modifier.fillMaxWidth()) {
        Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Text("Contraintes du voyage", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
            if (constraints.isEmpty()) {
                Text("Aucune contrainte.", style = MaterialTheme.typography.bodySmall)
            } else {
                constraints.forEach { constraint ->
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(constraint, modifier = Modifier.weight(1f))
                        TextButton(
                            onClick = {
                                vm.updateTripConstraints(constraints.filterNot { it.equals(constraint, ignoreCase = true) }.joinToString(", "))
                            },
                            enabled = !vm.state.loading
                        ) { Text("Supprimer") }
                    }
                }
                Divider()
            }
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                OutlinedTextField(
                    value = newConstraint,
                    onValueChange = { newConstraint = it },
                    label = { Text("Nouvelle contrainte") },
                    modifier = Modifier.weight(1f),
                    singleLine = true
                )
                Button(
                    onClick = {
                        val updated = (constraints + parseCsvSet(newConstraint))
                            .distinctBy { it.lowercase(Locale.ROOT) }
                            .joinToString(", ")
                        newConstraint = ""
                        vm.updateTripConstraints(updated)
                    },
                    enabled = newConstraint.isNotBlank() && !vm.state.loading
                ) { Text("Ajouter") }
            }
        }
    }
}

@Composable
fun CurrentUserClaimCard(vm: MainViewModel) {
    val state = vm.state
    val linked = state.persons.any { it.linkedUserId == state.auth?.userId && it.active }
    if (linked) return
    val guests = state.persons.filter { it.active && it.guest && it.linkedUserId == null }
    ElevatedCard(modifier = Modifier.fillMaxWidth()) {
        Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Text("Mon rattachement", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
            Button(
                onClick = { vm.createCurrentUserPerson(applyProfile = true) },
                enabled = !state.loading,
                modifier = Modifier.fillMaxWidth()
            ) { Text("M’ajouter avec mon profil") }
            OutlinedButton(
                onClick = { vm.createCurrentUserPerson(applyProfile = false) },
                enabled = !state.loading,
                modifier = Modifier.fillMaxWidth()
            ) { Text("M’ajouter sans profil") }
            if (guests.isNotEmpty()) {
                Divider()
                Text("Personnes à rattacher", fontWeight = FontWeight.Bold)
                guests.forEach { guest ->
                        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                            Column(modifier = Modifier.weight(1f)) {
                                Text(guest.name, fontWeight = FontWeight.Bold)
                                Text(guest.presencePeriods.joinToString(" · ") { "${dateFr(it.startDate)} → ${dateFr(it.endDate)}" })
                            }
                            Column(horizontalAlignment = Alignment.End) {
                                TextButton(onClick = { vm.linkGuest(guest.id, applyProfile = true) }) { Text("Rattacher + profil") }
                                TextButton(onClick = { vm.linkGuest(guest.id, applyProfile = false) }) { Text("Rattacher") }
                            }
                        }
                }
            }
        }
    }
}
