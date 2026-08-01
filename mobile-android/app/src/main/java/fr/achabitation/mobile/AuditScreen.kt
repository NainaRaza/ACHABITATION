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

fun auditContent(vm: MainViewModel, scope: LazyListScope) = with(scope) {
    if (vm.state.auditLogs.isEmpty()) {
        item { EmptyCard("Aucun événement.") }
    } else {
        items(vm.state.auditLogs, key = { it.id }) { log -> AuditCard(log) }
    }
}

fun auditActionLabel(action: String): String = when (action) {
    "TRIP_CREATED" -> "Voyage créé"
    "TRIP_UPDATED" -> "Voyage modifié"
    "TRIP_MEMBER_JOINED" -> "Membre ajouté"
    "PERSON_CREATED" -> "Personne ajoutée"
    "PERSON_UPDATED" -> "Personne modifiée"
    "PERSON_DISABLED" -> "Personne désactivée"
    "PERSON_LINKED_TO_USER" -> "Compte rattaché"
    "EXPENSE_CREATED" -> "Dépense ajoutée"
    "EXPENSE_UPDATED" -> "Dépense modifiée"
    "EXPENSE_DELETED" -> "Dépense supprimée"
    "INVITATION_CREATED" -> "Invitation créée"
    "INVITATION_REVOKED" -> "Invitation révoquée"
    "EXPORT_GENERATED" -> "Export généré"
    else -> "Modification"
}

@Composable
fun AuditCard(log: AuditLogResponse) {
    ElevatedCard(modifier = Modifier.fillMaxWidth()) {
        Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
            Text(log.description, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
            Text("${auditActionLabel(log.action)} · ${log.createdAt ?: "—"}", style = MaterialTheme.typography.bodySmall)
        }
    }
}
