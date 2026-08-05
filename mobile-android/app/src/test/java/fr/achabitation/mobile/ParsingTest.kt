package fr.achabitation.mobile

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class ParsingTest {
    @Test
    fun parse_decimal_accepts_french_comma() {
        assertEquals(12.5, decimalOrNull("12,50")!!, 0.0001)
    }

    @Test
    fun parse_decimal_rejects_invalid_input() {
        assertNull(decimalOrNull("abc"))
    }

    @Test
    fun parse_custom_amount_map_accepts_multiple_separators() {
        val parsed = parseCustomAmountMap("Halal=10, Végétarien:4.5")
        assertEquals(10.0, parsed["Halal"]!!, 0.0001)
        assertEquals(4.5, parsed["Végétarien"]!!, 0.0001)
    }

    @Test
    fun positive_custom_amounts_keeps_only_positive_numeric_values() {
        val parsed = positiveCustomAmounts(mapOf("Vegan" to "12,50", "PMR" to "0", "Sans porc" to "abc"))
        assertEquals(1, parsed.size)
        assertEquals(12.5, parsed["Vegan"]!!, 0.0001)
    }

    @Test
    fun stay_expense_helpers_compute_nights_and_labels() {
        val person = PersonResponse(
            id = "p1",
            name = "Sofia",
            presencePeriods = listOf(
                PresencePeriodResponse("2026-08-01", "2026-08-06"),
                PresencePeriodResponse("2026-08-10", "2026-08-12")
            )
        )

        assertEquals(7L, stayNightCount(person))
        assertEquals("Dépense de séjour", expenseTypeLabel("STAY"))
        assertEquals(true, isPersonPresentOn(person, "2026-08-11"))
        assertEquals(false, isPersonPresentOn(person, "2026-08-08"))
    }
}
