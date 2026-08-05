// @ts-check

/**
 * @typedef {'NORMAL' | 'GLOBAL' | 'STAY'} ExpenseType
 */

/**
 * @typedef {Object} Trip
 * @property {string} id
 * @property {string} name
 * @property {string=} startDate
 * @property {string=} endDate
 * @property {string=} currency
 * @property {string[]=} customConstraints
 */

/**
 * @typedef {Object} Person
 * @property {string} id
 * @property {string} name
 * @property {boolean=} active
 * @property {boolean=} vegetarian
 * @property {boolean=} noAlcohol
 * @property {string[]=} customConstraints
 * @property {string[]=} excludedConstraints
 * @property {number=} remainingBudget
 * @property {number=} rav
 * @property {number=} livingRest
 * @property {boolean=} livingRestHidden
 * @property {string=} weightMode
 * @property {{startDate: string, endDate: string}[]=} presencePeriods
 * @property {string=} arrivalDate
 * @property {string=} departureDate
 */

/**
 * @typedef {Object} Expense
 * @property {string=} id
 * @property {string} title
 * @property {string} date
 * @property {string=} payerPersonId
 * @property {string=} payerName
 * @property {number} totalAmount
 * @property {number=} meatAmount
 * @property {number=} alcoholAmount
 * @property {Record<string, number>=} customConstraintAmounts
 * @property {ExpenseType=} type
 * @property {boolean=} advancedMode
 * @property {string[]=} manualParticipantIds
 * @property {string=} currency
 * @property {number=} exchangeRateToTripCurrency
 */

/**
 * @typedef {Object} AllocationPreviewRow
 * @property {string} label
 * @property {number} amount
 * @property {Person[]} included
 * @property {Person[]} excluded
 */

/**
 * @typedef {Object} AllocationPreview
 * @property {AllocationPreviewRow[]} rows
 * @property {string[]} warnings
 * @property {string} helpText
 */

/**
 * @typedef {Object} AppState
 * @property {unknown} user
 * @property {unknown} profile
 * @property {Trip[]} trips
 * @property {Trip|null} selectedTrip
 * @property {Person[]} persons
 * @property {Expense[]} expenses
 * @property {unknown} summary
 * @property {unknown[]} auditLogs
 * @property {unknown[]} invitations
 */

/**
 * Contexte applicatif partagé entre les modules historiques.
 * Il est volontairement extensible pour ne pas forcer une réécriture complète du front.
 * @typedef {Object.<string, any> & {
 *   state: AppState,
 *   $: (id: string) => HTMLElement,
 *   api: (path: string, options?: RequestInit) => Promise<any>,
 *   showMessage: (message: string, type?: string) => void,
 *   showApiError: (prefix: string, error: unknown) => void,
 *   money: (amount: number, currency?: string) => string,
 *   dateFr: (date?: string) => string,
 *   selectedCurrency: () => string,
 *   canonicalConstraintName: (name?: string) => string,
 *   constraintKey: (name?: string) => string,
 *   asArray: <T>(value: T[] | null | undefined) => T[],
 *   writeJson: (key: string, value: unknown) => void
 * }} AppContext
 */

export {};
