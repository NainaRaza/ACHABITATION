# Inventaire du code

Inventaire généré et commenté pour la version documentée. Les signatures sont indicatives ; le code reste l’autorité.

## 1. Backend Java

### `backend-api/src/main/java/fr/achabitation/AchabitationApplication.java`

Point d’entrée Spring Boot.

Méthodes publiques détectées : `main(String[] args)`.

### `backend-api/src/main/java/fr/achabitation/api/controller/ApiExceptionHandler.java`

Normalise validation, erreurs métier, sécurité et erreurs internes.

Méthodes publiques détectées : `ApiError(Instant timestamp, int status, String error, List<String> details, String requestId)`, `unauthorized(AuthenticationCredentialsNotFoundException ex)`, `forbidden(AccessDeniedException ex)`, `illegalArgument(IllegalArgumentException ex)`, `validation(MethodArgumentNotValidException ex)`, `constraintViolation(ConstraintViolationException ex)`, `responseStatus(ResponseStatusException ex)`, `dataIntegrity(DataIntegrityViolationException ex)`, `unexpected(Exception ex)`.

### `backend-api/src/main/java/fr/achabitation/api/controller/AuditController.java`

Expose l’audit aux administrateurs.

Méthodes publiques détectées : `list(@PathVariable UUID tripId, HttpServletRequest httpRequest)`.

### `backend-api/src/main/java/fr/achabitation/api/controller/AuthController.java`

Expose authentification, compte, profil, sessions, export et anonymisation.

Méthodes publiques détectées : `register(HttpServletRequest httpRequest, HttpServletResponse httpResponse, @Valid @RequestBody RegisterRequest request)`, `login(HttpServletRequest httpRequest, HttpServletResponse httpResponse, @Valid @RequestBody LoginRequest request)`, `requestEmailVerification(HttpServletRequest httpRequest, @Valid @RequestBody EmailVerificationRequest request)`, `confirmEmailVerification(HttpServletRequest httpRequest, HttpServletResponse httpResponse, @Valid @RequestBody EmailVerificationConfirmRequest request)`, `requestPasswordReset(HttpServletRequest httpRequest, @Valid @RequestBody PasswordResetRequest request)`, `resetPassword(HttpServletRequest httpRequest, HttpServletResponse httpResponse, @Valid @RequestBody PasswordResetConfirmRequest request)`, `logout(HttpServletRequest request, HttpServletResponse response)`, `sessions(HttpServletRequest request)`, `revokeSession(HttpServletRequest request, @PathVariable UUID sessionId)`, `logoutAll(HttpServletRequest request, HttpServletResponse response)`, `profile(HttpServletRequest request)`, `updateAccount(HttpServletRequest request, @Valid @RequestBody AccountUpdateRequest accountRequest)`, `changePassword(HttpServletRequest request, HttpServletResponse response, @Valid @RequestBody PasswordChangeRequest passwordRequest)`, `exportAccount(HttpServletRequest request)`, `deleteAccount(HttpServletRequest request, HttpServletResponse response)`, `updateProfile(HttpServletRequest request, @Valid @RequestBody UserProfileRequest profileRequest)`, `applyProfileToLinkedPersons(HttpServletRequest request, @Valid @RequestBody ApplyProfileToLinkedPersonsRequest applyRequest)`, `csrf(CsrfToken token)`.

### `backend-api/src/main/java/fr/achabitation/api/controller/ExpenseController.java`

Expose le CRUD des dépenses.

Méthodes publiques détectées : `create(@PathVariable UUID tripId, @Valid @RequestBody ExpenseCreateRequest request, HttpServletRequest httpRequest)`, `list(@PathVariable UUID tripId, HttpServletRequest httpRequest)`, `update(@PathVariable UUID tripId, @PathVariable UUID expenseId, @Valid @RequestBody ExpenseCreateRequest request, HttpServletRequest httpRequest)`, `delete(@PathVariable UUID tripId, @PathVariable UUID expenseId, HttpServletRequest httpRequest)`.

### `backend-api/src/main/java/fr/achabitation/api/controller/ExportController.java`

Produit les exports CSV.

Méthodes publiques détectées : `expensesCsv(@PathVariable UUID tripId, HttpServletRequest request)`, `summaryCsv(@PathVariable UUID tripId, HttpServletRequest request)`.

### `backend-api/src/main/java/fr/achabitation/api/controller/HealthController.java`

Expose health, liveness et readiness.

Méthodes publiques détectées : `health()`, `liveness()`, `readiness()`.

### `backend-api/src/main/java/fr/achabitation/api/controller/PersonController.java`

Expose CRUD fonctionnel, liaison et personne courante.

Méthodes publiques détectées : `create(@PathVariable UUID tripId, @Valid @RequestBody PersonCreateRequest request, HttpServletRequest httpRequest)`, `createForCurrentUser(@PathVariable UUID tripId, @Valid @RequestBody CurrentUserPersonCreateRequest request, HttpServletRequest httpRequest)`, `list(@PathVariable UUID tripId, HttpServletRequest httpRequest)`, `update(@PathVariable UUID tripId, @PathVariable UUID personId, @Valid @RequestBody PersonUpdateRequest request, HttpServletRequest httpRequest)`, `linkCurrentUser(@PathVariable UUID tripId, @PathVariable UUID personId, @RequestBody(required = false)`, `disable(@PathVariable UUID tripId, @PathVariable UUID personId, HttpServletRequest httpRequest)`.

### `backend-api/src/main/java/fr/achabitation/api/controller/SummaryController.java`

Expose soldes et remboursements calculés.

Méthodes publiques détectées : `summary(@PathVariable UUID tripId, HttpServletRequest httpRequest)`.

### `backend-api/src/main/java/fr/achabitation/api/controller/TripController.java`

Expose voyages, contraintes, invitations et adhésion.

Méthodes publiques détectées : `create(@Valid @RequestBody TripCreateRequest request, HttpServletRequest httpRequest)`, `list(HttpServletRequest httpRequest)`, `joinByCode(@Valid @RequestBody JoinTripByCodeRequest request, HttpServletRequest httpRequest)`, `updateConstraints(@PathVariable UUID tripId, @Valid @RequestBody TripConstraintUpdateRequest request, HttpServletRequest httpRequest)`, `join(@PathVariable UUID tripId, @Valid @RequestBody(required = false)`, `createInvitation(@PathVariable UUID tripId, @Valid @RequestBody(required = false)`, `listInvitations(@PathVariable UUID tripId, HttpServletRequest httpRequest)`, `revokeInvitation(@PathVariable UUID tripId, @PathVariable UUID invitationId, HttpServletRequest httpRequest)`.

### `backend-api/src/main/java/fr/achabitation/api/dto/AuditDtos.java`

Regroupe les records de requête/réponse et validations du domaine correspondant.

Méthodes publiques détectées : `AuditLogResponse(UUID id, AuditAction action, String entityType, UUID entityId, String description, UUID actorUserId, Instant createdAt)`.

### `backend-api/src/main/java/fr/achabitation/api/dto/AuthDtos.java`

Regroupe les records de requête/réponse et validations du domaine correspondant.

Méthodes publiques détectées : `RegisterRequest(@Email @NotBlank String email, @NotBlank @Size(min = 2, max = 120)`, `LoginRequest(@NotBlank String email, @NotBlank String password)`, `AccountUpdateRequest(@Email @NotBlank String email, @NotBlank @Size(min = 2, max = 120)`, `PasswordChangeRequest(@NotBlank String currentPassword, @NotBlank @Size(min = 8, max = 120)`, `PasswordResetRequest(@Email @NotBlank String email)`, `EmailVerificationRequest(@Email @NotBlank String email)`, `EmailVerificationConfirmRequest(@NotBlank String token)`, `PasswordResetConfirmRequest(@NotBlank String token, @NotBlank @Size(min = 8, max = 120)`, `OperationResponse(String note)`, `AuthResponse(UUID userId, String email, String displayName, boolean emailVerified, String accessToken, boolean sessionEstablished, String note)`, `UserProfileRequest(@Size(max = 120)`, `ApplyProfileToLinkedPersonsRequest(Set<UUID> personIds)`, `LinkedProfilePersonResponse(UUID personId, String personName, UUID tripId, String tripName)`, `UserProfileResponse(UUID userId, String email, String displayName, boolean emailVerified, BigDecimal livingRest, WeightMode weightMode, boolean advancedLivingRest, BigDecimal netIncomeAfterTax, BigDecimal rent, BigDecimal credits, BigDecimal fixedCharges, BigDecimal transport, BigDecimal insurance, BigDecimal otherMandatoryExpenses, BigDecimal menstrualProtection, boolean vegetarian, boolean noAlcohol, boolean livingRestPublic, Set<String> knownCustomConstraints, Set<String> customConstraints, List<LinkedProfilePersonResponse> linkedPersons)`, `AccountExportTrip(UUID tripId, String tripName, String role, Instant joinedAt)`, `AccountExportLinkedPerson(UUID personId, String personName, UUID tripId, String tripName, boolean livingRestPublic)`, `AccountExportInvitation(UUID invitationId, UUID tripId, String tripName, String roleToGrant, Instant createdAt, Instant expiresAt, boolean revoked)`, `AccountExportAuditLog(UUID auditLogId, UUID tripId, String tripName, String action, String entityType, UUID entityId, Instant createdAt)`, `AccountExportExpense(UUID expenseId, UUID tripId, String tripName, String title, BigDecimal totalAmount, String currency)`, `AccountExportResponse(UUID userId, String email, String displayName, UserProfileResponse profile, List<AccountExportTrip> trips, List<AccountExportLinkedPerson> linkedPersons, List<AccountExportInvitation> createdInvitations, List<AccountExportAuditLog> auditLogs, List<AccountExportExpense> paidExpenses, Instant exportedAt)`.

### `backend-api/src/main/java/fr/achabitation/api/dto/ExpenseDtos.java`

Regroupe les records de requête/réponse et validations du domaine correspondant.

Méthodes publiques détectées : `ExpenseCreateRequest(@NotBlank @Size(max = 180)`, `ExpenseResponse(UUID id, String title, LocalDate date, UUID payerPersonId, String payerName, BigDecimal totalAmount, BigDecimal meatAmount, BigDecimal alcoholAmount, Map<String, BigDecimal> customConstraintAmounts, ExpenseType type, boolean advancedMode, Set<UUID> manualParticipantIds, String currency, BigDecimal exchangeRateToTripCurrency)`.

### `backend-api/src/main/java/fr/achabitation/api/dto/PersonDtos.java`

Regroupe les records de requête/réponse et validations du domaine correspondant.

Méthodes publiques détectées : `PresencePeriodRequest(@NotNull LocalDate startDate, @NotNull LocalDate endDate)`, `PresencePeriodResponse(LocalDate startDate, LocalDate endDate)`, `PersonCreateRequest(@NotBlank @Size(max = 120)`, `PersonUpdateRequest(@NotBlank @Size(max = 120)`, `LinkGuestRequest(UUID userId, boolean applyProfileToGuest)`, `CurrentUserPersonCreateRequest(@Size(max = 120)`, `PersonResponse(UUID id, String name, UUID linkedUserId, String linkedUserEmail, boolean guest, BigDecimal livingRest, boolean livingRestHidden, boolean livingRestPublic, boolean canEditFinancialProfile, WeightMode weightMode, boolean advancedLivingRest, BigDecimal netIncomeAfterTax, BigDecimal rent, BigDecimal credits, BigDecimal fixedCharges, BigDecimal transport, BigDecimal insurance, BigDecimal otherMandatoryExpenses, BigDecimal menstrualProtection, boolean vegetarian, boolean noAlcohol, Set<String> customConstraints, boolean active, List<PresencePeriodResponse> presencePeriods)`.

### `backend-api/src/main/java/fr/achabitation/api/dto/SummaryDtos.java`

Regroupe les records de requête/réponse et validations du domaine correspondant.

Méthodes publiques détectées : `BalanceResponse(UUID personId, String personName, BigDecimal totalPaid, BigDecimal totalOwed, BigDecimal balance)`, `SettlementResponse(UUID fromPersonId, String fromPersonName, UUID toPersonId, String toPersonName, BigDecimal amount)`, `SummaryResponse(String referenceCurrency, List<BalanceResponse> balances, List<SettlementResponse> settlements)`.

### `backend-api/src/main/java/fr/achabitation/api/dto/TripDtos.java`

Regroupe les records de requête/réponse et validations du domaine correspondant.

Méthodes publiques détectées : `TripCreateRequest(@NotBlank @Size(max = 160)`, `TripConstraintUpdateRequest(@Size(max = 50)`, `JoinTripRequest(UUID guestPersonId, boolean applyProfileToGuest, String invitationCode)`, `JoinTripByCodeRequest(UUID guestPersonId, boolean applyProfileToGuest, String invitationCode)`, `TripInvitationCreateRequest(TripRole roleToGrant, @Min(1)`, `TripInvitationResponse(UUID id, UUID tripId, String code, TripRole roleToGrant, Instant createdAt, Instant expiresAt, boolean revoked, boolean usable)`, `TripResponse(UUID id, String name, @NotNull LocalDate startDate, @NotNull LocalDate endDate, String referenceCurrency, Set<String> customConstraints, boolean active)`.

### `backend-api/src/main/java/fr/achabitation/application/AccountDataService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `exportAccount(UserEntity user)`, `deleteAccount(UserEntity user)`.

### `backend-api/src/main/java/fr/achabitation/application/AccountEmailService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `sendPasswordReset(String email, String rawToken)`, `sendEmailVerification(String email, String rawToken)`.

### `backend-api/src/main/java/fr/achabitation/application/AccountIdentityService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `normalizedEmail(String email)`, `normalizedDisplayName(String displayName)`, `ensureValidDisplayName(String displayName)`, `findUserByEmailOrDisplayName(String identifier)`.

### `backend-api/src/main/java/fr/achabitation/application/AccountSessionService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `createSession(UserEntity user, String deviceLabel)`, `logoutCurrent(UserEntity user, UUID currentSessionId)`, `logoutAll(UserEntity user)`, `listSessions(UserEntity user, UUID currentSessionId)`, `revokeSession(UserEntity user, UUID sessionId)`.

### `backend-api/src/main/java/fr/achabitation/application/AuditQueryService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `list(UUID tripId, UserEntity actor)`.

### `backend-api/src/main/java/fr/achabitation/application/AuditService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `log(TripEntity trip, UserEntity actor, AuditAction action, String entityType, UUID entityId, String description)`.

### `backend-api/src/main/java/fr/achabitation/application/AuthContextService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `optionalUser(HttpServletRequest request)`, `requiredUser(HttpServletRequest request)`, `currentSessionId(HttpServletRequest request)`.

### `backend-api/src/main/java/fr/achabitation/application/AuthService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `register(RegisterRequest request)`, `login(LoginRequest request)`, `updateAccount(UserEntity user, AccountUpdateRequest request)`, `logoutCurrent(UserEntity user, UUID currentSessionId)`, `logoutAll(UserEntity user)`, `changePassword(UserEntity user, PasswordChangeRequest request)`, `requestEmailVerification(EmailVerificationRequest request)`, `confirmEmailVerification(EmailVerificationConfirmRequest request)`, `requestPasswordReset(PasswordResetRequest request)`, `resetPassword(PasswordResetConfirmRequest request)`, `listSessions(UserEntity user, UUID currentSessionId)`, `revokeSession(UserEntity user, UUID sessionId)`, `exportAccount(UserEntity user)`, `deleteAccount(UserEntity user)`.

### `backend-api/src/main/java/fr/achabitation/application/AuthorizationService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `requireAuthenticated(UserEntity user)`, `requireTripMember(UUID tripId, UserEntity user)`, `requireReadable(UUID tripId, UserEntity user)`, `requireWritable(UUID tripId, UserEntity user)`, `requireAdmin(UUID tripId, UserEntity user)`, `isAdmin(UUID tripId, UserEntity user)`, `isLinkedPersonOwner(PersonEntity person, UserEntity user)`, `requirePersonUpdateAllowed(PersonEntity person, UserEntity user)`, `canEditFinancialProfile(PersonEntity person, UserEntity user)`, `readableTripIds(UserEntity user)`, `requirePersonInReadableTrip(UUID tripId, UUID personId, UserEntity user)`.

### `backend-api/src/main/java/fr/achabitation/application/EntityMapper.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `normalizeName(String input)`, `money(BigDecimal value)`, `positiveRate(BigDecimal value)`, `moneyMap(Map<String, BigDecimal> input)`, `stringSet(Set<String> input)`, `toTripResponse(TripEntity trip)`, `toPersonResponse(PersonEntity person)`, `toPersonResponse(PersonEntity person, UserEntity viewer)`, `toExpenseResponse(ExpenseEntity expense)`, `toDomainPerson(PersonEntity person)`, `toDomainExpense(ExpenseEntity expense)`, `toAuditResponse(AuditLogEntity log)`.

### `backend-api/src/main/java/fr/achabitation/application/ExpenseService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `create(UUID tripId, ExpenseCreateRequest request, UserEntity actor)`, `update(UUID tripId, UUID expenseId, ExpenseCreateRequest request, UserEntity actor)`, `delete(UUID tripId, UUID expenseId, UserEntity actor)`, `list(UUID tripId, UserEntity actor)`.

### `backend-api/src/main/java/fr/achabitation/application/ExportService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `expensesCsv(UUID tripId, UserEntity actor)`, `summaryCsv(UUID tripId, UserEntity actor)`.

### `backend-api/src/main/java/fr/achabitation/application/LoginRateLimiter.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `check(HttpServletRequest request, String action)`.

### `backend-api/src/main/java/fr/achabitation/application/PersonService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `create(UUID tripId, PersonCreateRequest request, UserEntity viewer)`, `createForCurrentUser(UUID tripId, CurrentUserPersonCreateRequest request, UserEntity user)`, `update(UUID tripId, UUID personId, PersonUpdateRequest request, UserEntity viewer)`, `linkToCurrentUser(UUID tripId, UUID personId, UserEntity user)`, `linkToCurrentUser(UUID tripId, UUID personId, UserEntity user, boolean applyProfileToGuest)`, `disable(UUID tripId, UUID personId, UserEntity viewer)`, `list(UUID tripId, UserEntity viewer)`, `getRequiredInTrip(UUID tripId, UUID personId)`.

### `backend-api/src/main/java/fr/achabitation/application/SecurityEventService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `log(UserEntity user, String event)`, `logEmailOnly(String email, String event)`.

### `backend-api/src/main/java/fr/achabitation/application/SessionCookieService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `writeSessionCookie(HttpServletResponse response, AuthResponse authResponse)`, `clearSessionCookie(HttpServletResponse response)`.

### `backend-api/src/main/java/fr/achabitation/application/SessionTokenService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `newRawToken()`, `hashToken(String rawToken)`.

### `backend-api/src/main/java/fr/achabitation/application/SummaryService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `summary(UUID tripId, UserEntity actor)`.

### `backend-api/src/main/java/fr/achabitation/application/TripService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `create(TripCreateRequest request, UserEntity owner)`, `updateConstraints(UUID tripId, TripConstraintUpdateRequest request, UserEntity actor)`, `joinByCode(JoinTripByCodeRequest request, UserEntity user)`, `join(UUID tripId, JoinTripRequest request, UserEntity user)`, `linkGuestToUser(UUID tripId, UUID personId, UserEntity user)`, `linkGuestToUser(UUID tripId, UUID personId, UserEntity user, boolean applyProfileToGuest)`, `createInvitation(UUID tripId, TripInvitationCreateRequest request, UserEntity actor)`, `listInvitations(UUID tripId, UserEntity actor)`, `revokeInvitation(UUID tripId, UUID invitationId, UserEntity actor)`, `list(UserEntity user)`, `getRequired(UUID tripId)`.

### `backend-api/src/main/java/fr/achabitation/application/UserProfileService.java`

Service applicatif/orchestrateur du cas d’usage indiqué par son nom.

Méthodes publiques détectées : `profile(UserEntity user)`, `updateProfile(UserEntity user, UserProfileRequest request)`, `applyProfileToLinkedPersons(UserEntity user, ApplyProfileToLinkedPersonsRequest request)`, `applyFinancialAndConstraintProfile(UserEntity user, UserProfileRequest request)`, `applyUserProfileToPerson(UserEntity user, PersonEntity person)`, `normalizeConstraints(Set<String> constraints)`, `ensureValidUserProfile(UserEntity user)`, `toProfileResponse(UserEntity user)`.

### `backend-api/src/main/java/fr/achabitation/config/CookieAuthenticatedCsrfMatcher.java`

Composant de configuration/sécurité Spring.

Méthodes publiques détectées : `matches(HttpServletRequest request)`.

### `backend-api/src/main/java/fr/achabitation/config/CorrelationIdFilter.java`

Gère X-Request-ID et MDC.

### `backend-api/src/main/java/fr/achabitation/config/OpenApiConfig.java`

Composant de configuration/sécurité Spring.

Méthodes publiques détectées : `achabitationOpenApi()`.

### `backend-api/src/main/java/fr/achabitation/config/ProductionConfigurationGuard.java`

Refuse une configuration prod incomplète ou dangereuse.

Méthodes publiques détectées : `run(ApplicationArguments args)`.

### `backend-api/src/main/java/fr/achabitation/config/SecurityConfig.java`

Chaîne Spring Security, CSRF, CORS et en-têtes.

Méthodes publiques détectées : `passwordEncoder()`, `securityFilterChain(HttpSecurity http, SessionTokenAuthenticationFilter sessionTokenAuthenticationFilter, CookieAuthenticatedCsrfMatcher cookieAuthenticatedCsrfMatcher)`, `corsConfigurationSource()`.

### `backend-api/src/main/java/fr/achabitation/config/SessionTokenAuthenticationFilter.java`

Authentifie cookie, Bearer ou X-Session-Token.

### `backend-api/src/main/java/fr/achabitation/config/SpaCsrfTokenRequestHandler.java`

Composant de configuration/sécurité Spring.

Méthodes publiques détectées : `handle(HttpServletRequest request, HttpServletResponse response, Supplier<CsrfToken> csrfToken)`, `resolveCsrfTokenValue(HttpServletRequest request, CsrfToken csrfToken)`.

### `backend-api/src/main/java/fr/achabitation/domain/BalanceCalculator.java`

Moteur métier autoritaire de répartition, arrondis et règlements.

Méthodes publiques détectées : `calculateSharesForExpense(DomainExpense expense, List<DomainPerson> persons)`, `calculateBalances(List<DomainExpense> expenses, List<DomainPerson> persons)`, `calculateSettlements(List<Balance> balances)`, `validateExpenseHasParticipants(DomainExpense expense, List<DomainPerson> persons)`.

### `backend-api/src/main/java/fr/achabitation/domain/model/Balance.java`

Modèle ou enum de domaine indépendant de JPA.

Méthodes publiques détectées : `Balance(DomainPerson person, BigDecimal totalPaid, BigDecimal totalOwed, BigDecimal balance)`.

### `backend-api/src/main/java/fr/achabitation/domain/model/DomainExpense.java`

Modèle ou enum de domaine indépendant de JPA.

Méthodes publiques détectées : `DomainExpense(UUID id, String title, LocalDate date, UUID payerId, BigDecimal totalAmount, BigDecimal meatAmount, BigDecimal alcoholAmount, Map<String, BigDecimal> customConstraintAmounts, ExpenseType type, boolean advancedMode, Set<UUID> manualParticipantIds, String currency, BigDecimal exchangeRateToTripCurrency)`.

### `backend-api/src/main/java/fr/achabitation/domain/model/DomainPerson.java`

Modèle ou enum de domaine indépendant de JPA.

Méthodes publiques détectées : `DomainPerson(UUID id, String name, BigDecimal livingRest, WeightMode weightMode, boolean vegetarian, boolean noAlcohol, Set<String> customConstraints, boolean active, List<PresencePeriod> presencePeriods)`, `isPresentOn(LocalDate date)`, `usesAverageWeight()`, `nightCount()`, `hasCustomConstraint(String constraintName)`.

### `backend-api/src/main/java/fr/achabitation/domain/model/ExpenseType.java`

Modèle ou enum de domaine indépendant de JPA.

Méthodes publiques détectées : `label()`.

### `backend-api/src/main/java/fr/achabitation/domain/model/PresencePeriod.java`

Modèle ou enum de domaine indépendant de JPA.

Méthodes publiques détectées : `PresencePeriod(LocalDate startDate, LocalDate endDate)`, `contains(LocalDate date)`.

### `backend-api/src/main/java/fr/achabitation/domain/model/Settlement.java`

Modèle ou enum de domaine indépendant de JPA.

Méthodes publiques détectées : `Settlement(DomainPerson from, DomainPerson to, BigDecimal amount)`.

### `backend-api/src/main/java/fr/achabitation/domain/model/WeightMode.java`

Modèle ou enum de domaine indépendant de JPA.

### `backend-api/src/main/java/fr/achabitation/domain/util/ConstraintNameUtils.java`

Composant Java du backend.

Méthodes publiques détectées : `canonicalDisplayName(String input)`, `key(String input)`.

### `backend-api/src/main/java/fr/achabitation/infrastructure/entity/AuditAction.java`

Entité ou enum de persistance JPA.

### `backend-api/src/main/java/fr/achabitation/infrastructure/entity/AuditLogEntity.java`

Entité ou enum de persistance JPA.

Méthodes publiques détectées : `getId()`, `setId(UUID id)`, `getTrip()`, `setTrip(TripEntity trip)`, `getActor()`, `setActor(UserEntity actor)`, `getAction()`, `setAction(AuditAction action)`, `getEntityType()`, `setEntityType(String entityType)`, `getEntityId()`, `setEntityId(UUID entityId)`, `getDescription()`, `setDescription(String description)`, `getCreatedAt()`, `setCreatedAt(Instant createdAt)`.

### `backend-api/src/main/java/fr/achabitation/infrastructure/entity/EmailVerificationTokenEntity.java`

Entité ou enum de persistance JPA.

Méthodes publiques détectées : `getId()`, `setId(UUID id)`, `getUser()`, `setUser(UserEntity user)`, `getTokenHash()`, `setTokenHash(String tokenHash)`, `getEmail()`, `setEmail(String email)`, `getCreatedAt()`, `setCreatedAt(Instant createdAt)`, `getExpiresAt()`, `setExpiresAt(Instant expiresAt)`, `getUsedAt()`, `setUsedAt(Instant usedAt)`, `isUsable(Instant now)`.

### `backend-api/src/main/java/fr/achabitation/infrastructure/entity/ExpenseEntity.java`

Entité ou enum de persistance JPA.

Méthodes publiques détectées : `getId()`, `setId(UUID id)`, `getTrip()`, `setTrip(TripEntity trip)`, `getTitle()`, `setTitle(String title)`, `getDate()`, `setDate(LocalDate date)`, `getPayer()`, `setPayer(PersonEntity payer)`, `getTotalAmount()`, `setTotalAmount(BigDecimal totalAmount)`, `getMeatAmount()`, `setMeatAmount(BigDecimal meatAmount)`, `getAlcoholAmount()`, `setAlcoholAmount(BigDecimal alcoholAmount)`, `getCustomConstraintAmounts()`, `setCustomConstraintAmounts(Map<String, BigDecimal> customConstraintAmounts)`, `getType()`, `setType(ExpenseType type)`.

### `backend-api/src/main/java/fr/achabitation/infrastructure/entity/ExpenseParticipantEntity.java`

Entité ou enum de persistance JPA.

Méthodes publiques détectées : `getId()`, `setId(UUID id)`, `getExpense()`, `setExpense(ExpenseEntity expense)`, `getPerson()`, `setPerson(PersonEntity person)`.

### `backend-api/src/main/java/fr/achabitation/infrastructure/entity/PasswordResetTokenEntity.java`

Entité ou enum de persistance JPA.

Méthodes publiques détectées : `getId()`, `setId(UUID id)`, `getUser()`, `setUser(UserEntity user)`, `getTokenHash()`, `setTokenHash(String tokenHash)`, `getCreatedAt()`, `setCreatedAt(Instant createdAt)`, `getExpiresAt()`, `setExpiresAt(Instant expiresAt)`, `getUsedAt()`, `setUsedAt(Instant usedAt)`, `isUsable(Instant now)`.

### `backend-api/src/main/java/fr/achabitation/infrastructure/entity/PersonEntity.java`

Entité ou enum de persistance JPA.

Méthodes publiques détectées : `getId()`, `setId(UUID id)`, `getTrip()`, `setTrip(TripEntity trip)`, `getName()`, `setName(String name)`, `getLinkedUser()`, `setLinkedUser(UserEntity linkedUser)`, `getNormalizedName()`, `setNormalizedName(String normalizedName)`, `getLivingRest()`, `setLivingRest(BigDecimal livingRest)`, `getWeightMode()`, `setWeightMode(WeightMode weightMode)`, `isAdvancedLivingRest()`, `setAdvancedLivingRest(boolean advancedLivingRest)`, `getNetIncomeAfterTax()`, `setNetIncomeAfterTax(BigDecimal netIncomeAfterTax)`, `getRent()`, `setRent(BigDecimal rent)`.

### `backend-api/src/main/java/fr/achabitation/infrastructure/entity/PresencePeriodEntity.java`

Entité ou enum de persistance JPA.

Méthodes publiques détectées : `getId()`, `setId(UUID id)`, `getPerson()`, `setPerson(PersonEntity person)`, `getStartDate()`, `setStartDate(LocalDate startDate)`, `getEndDate()`, `setEndDate(LocalDate endDate)`.

### `backend-api/src/main/java/fr/achabitation/infrastructure/entity/TripEntity.java`

Entité ou enum de persistance JPA.

Méthodes publiques détectées : `getId()`, `setId(UUID id)`, `getName()`, `setName(String name)`, `getStartDate()`, `setStartDate(LocalDate startDate)`, `getEndDate()`, `setEndDate(LocalDate endDate)`, `getReferenceCurrency()`, `setReferenceCurrency(String referenceCurrency)`, `getCustomConstraints()`, `setCustomConstraints(Set<String> customConstraints)`, `isActive()`, `setActive(boolean active)`, `getCreatedAt()`, `setCreatedAt(Instant createdAt)`.

### `backend-api/src/main/java/fr/achabitation/infrastructure/entity/TripInvitationEntity.java`

Entité ou enum de persistance JPA.

Méthodes publiques détectées : `getId()`, `setId(UUID id)`, `getTrip()`, `setTrip(TripEntity trip)`, `getCreatedBy()`, `setCreatedBy(UserEntity createdBy)`, `getCode()`, `setCode(String code)`, `getRoleToGrant()`, `setRoleToGrant(TripRole roleToGrant)`, `getCreatedAt()`, `setCreatedAt(Instant createdAt)`, `getExpiresAt()`, `setExpiresAt(Instant expiresAt)`, `getRevokedAt()`, `setRevokedAt(Instant revokedAt)`, `isUsable(Instant now)`.

### `backend-api/src/main/java/fr/achabitation/infrastructure/entity/TripMemberEntity.java`

Entité ou enum de persistance JPA.

Méthodes publiques détectées : `getId()`, `setId(UUID id)`, `getTrip()`, `setTrip(TripEntity trip)`, `getUser()`, `setUser(UserEntity user)`, `getRole()`, `setRole(TripRole role)`, `getJoinedAt()`, `setJoinedAt(Instant joinedAt)`.

### `backend-api/src/main/java/fr/achabitation/infrastructure/entity/TripRole.java`

Entité ou enum de persistance JPA.

### `backend-api/src/main/java/fr/achabitation/infrastructure/entity/UserEntity.java`

Entité ou enum de persistance JPA.

Méthodes publiques détectées : `getId()`, `setId(UUID id)`, `getEmail()`, `setEmail(String email)`, `getDisplayName()`, `setDisplayName(String displayName)`, `getPasswordHash()`, `setPasswordHash(String passwordHash)`, `getSessionTokenHash()`, `setSessionTokenHash(String sessionTokenHash)`, `getSessionTokenIssuedAt()`, `setSessionTokenIssuedAt(Instant sessionTokenIssuedAt)`, `getLivingRest()`, `setLivingRest(BigDecimal livingRest)`, `getWeightMode()`, `setWeightMode(WeightMode weightMode)`, `isAdvancedLivingRest()`, `setAdvancedLivingRest(boolean advancedLivingRest)`, `getNetIncomeAfterTax()`, `setNetIncomeAfterTax(BigDecimal netIncomeAfterTax)`.

### `backend-api/src/main/java/fr/achabitation/infrastructure/entity/UserSessionEntity.java`

Entité ou enum de persistance JPA.

Méthodes publiques détectées : `getId()`, `setId(UUID id)`, `getUser()`, `setUser(UserEntity user)`, `getTokenHash()`, `setTokenHash(String tokenHash)`, `getDeviceLabel()`, `setDeviceLabel(String deviceLabel)`, `getCreatedAt()`, `setCreatedAt(Instant createdAt)`, `getLastUsedAt()`, `setLastUsedAt(Instant lastUsedAt)`, `getExpiresAt()`, `setExpiresAt(Instant expiresAt)`, `getRevokedAt()`, `setRevokedAt(Instant revokedAt)`, `getUserAgent()`, `setUserAgent(String userAgent)`, `getIpHint()`, `setIpHint(String ipHint)`.

### `backend-api/src/main/java/fr/achabitation/infrastructure/repository/AuditLogRepository.java`

Repository Spring Data pour l’entité correspondante.

### `backend-api/src/main/java/fr/achabitation/infrastructure/repository/EmailVerificationTokenRepository.java`

Repository Spring Data pour l’entité correspondante.

### `backend-api/src/main/java/fr/achabitation/infrastructure/repository/ExpenseRepository.java`

Repository Spring Data pour l’entité correspondante.

### `backend-api/src/main/java/fr/achabitation/infrastructure/repository/PasswordResetTokenRepository.java`

Repository Spring Data pour l’entité correspondante.

### `backend-api/src/main/java/fr/achabitation/infrastructure/repository/PersonRepository.java`

Repository Spring Data pour l’entité correspondante.

### `backend-api/src/main/java/fr/achabitation/infrastructure/repository/TripInvitationRepository.java`

Repository Spring Data pour l’entité correspondante.

### `backend-api/src/main/java/fr/achabitation/infrastructure/repository/TripMemberRepository.java`

Repository Spring Data pour l’entité correspondante.

### `backend-api/src/main/java/fr/achabitation/infrastructure/repository/TripRepository.java`

Repository Spring Data pour l’entité correspondante.

### `backend-api/src/main/java/fr/achabitation/infrastructure/repository/UserRepository.java`

Repository Spring Data pour l’entité correspondante.

### `backend-api/src/main/java/fr/achabitation/infrastructure/repository/UserSessionRepository.java`

Repository Spring Data pour l’entité correspondante.

## 2. Frontend web

- `frontend-web/app.js` — Point d’entrée, construction du contexte applicatif et installation des modules.
- `frontend-web/src/api.js` — Client HTTP, URL API, cookie/CSRF, erreurs et session.
- `frontend-web/src/audit.js` — Audit.
- `frontend-web/src/auth.js` — Parcours inscription/connexion/logout.
- `frontend-web/src/constraints.js` — Contraintes dynamiques.
- `frontend-web/src/dom.js` — Références aux éléments DOM.
- `frontend-web/src/expenses/allocation.js` — Aperçu local de la répartition.
- `frontend-web/src/expenses/form.js` — État et logique du formulaire de dépense.
- `frontend-web/src/expenses/render.js` — Rendu global.
- `frontend-web/src/expenses.js` — Orchestration de la fonctionnalité dépenses.
- `frontend-web/src/form-helpers.js` — Aides de formulaire.
- `frontend-web/src/invitations.js` — Invitations.
- `frontend-web/src/persons.js` — Personnes, présences et profils.
- `frontend-web/src/profile.js` — Profil et compte.
- `frontend-web/src/render.js` — Rendu global.
- `frontend-web/src/state.js` — État global et persistance locale.
- `frontend-web/src/summary.js` — Soldes, règlements et exports.
- `frontend-web/src/trips.js` — Voyages et sélection.
- `frontend-web/src/types.js` — Typedefs JSDoc partagés.
- `frontend-web/src/ui.js` — Gestion générique de l’interface et des messages.
- `frontend-web/src/utils.js` — Utilitaires de formatage et calcul simple.
- `frontend-web/src/globals.d.ts` — Module ou déclaration du frontend web.

Fichiers racine complémentaires : `index.html`, `styles.css`, `package.json`, `playwright.config.mjs`, scripts `run-web` et `run-tests`.

## 3. Android

- `mobile-android/app/src/main/java/fr/achabitation/mobile/AchabitationApi.kt` — Contrat client et implémentation HTTP/JSON de l’API.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/ApiModels.kt` — DTO Kotlin, enums et payloads.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/AuditScreen.kt` — Historique d’audit.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/AuthScreen.kt` — Connexion et inscription.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/ExpensesScreen.kt` — Saisie et liste des dépenses.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/HomeScreen.kt` — Accueil, voyages, compte et profil.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/InvitationsScreen.kt` — Gestion des invitations.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/MainActivity.kt` — Point d’entrée Compose.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/MainViewModel.kt` — Orchestrateur d’état, navigation et appels réseau.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/PersonsScreen.kt` — Personnes et présences.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/SecurePreferences.kt` — Stockage chiffré Android.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/SessionStorage.kt` — Abstraction de persistance de session.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/SummaryScreen.kt` — Soldes et exports.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/TripScreen.kt` — Vue voyage et contraintes.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/UiComponents.kt` — Composants Compose partagés.
- `mobile-android/app/src/main/java/fr/achabitation/mobile/UiTheme.kt` — Thème Compose.

## 4. Desktop legacy

- `desktop-legacy/src/com/vacances/ravtricount/AppState.java` — composant Swing historique `AppState`.
- `desktop-legacy/src/com/vacances/ravtricount/Balance.java` — composant Swing historique `Balance`.
- `desktop-legacy/src/com/vacances/ravtricount/BalanceService.java` — composant Swing historique `BalanceService`.
- `desktop-legacy/src/com/vacances/ravtricount/DataStore.java` — composant Swing historique `DataStore`.
- `desktop-legacy/src/com/vacances/ravtricount/Expense.java` — composant Swing historique `Expense`.
- `desktop-legacy/src/com/vacances/ravtricount/ExpensePanel.java` — composant Swing historique `ExpensePanel`.
- `desktop-legacy/src/com/vacances/ravtricount/ExpenseTableModel.java` — composant Swing historique `ExpenseTableModel`.
- `desktop-legacy/src/com/vacances/ravtricount/ExpenseType.java` — composant Swing historique `ExpenseType`.
- `desktop-legacy/src/com/vacances/ravtricount/Main.java` — composant Swing historique `Main`.
- `desktop-legacy/src/com/vacances/ravtricount/MainFrame.java` — composant Swing historique `MainFrame`.
- `desktop-legacy/src/com/vacances/ravtricount/Person.java` — composant Swing historique `Person`.
- `desktop-legacy/src/com/vacances/ravtricount/PersonPanel.java` — composant Swing historique `PersonPanel`.
- `desktop-legacy/src/com/vacances/ravtricount/PersonTableModel.java` — composant Swing historique `PersonTableModel`.
- `desktop-legacy/src/com/vacances/ravtricount/Settlement.java` — composant Swing historique `Settlement`.
- `desktop-legacy/src/com/vacances/ravtricount/SummaryPanel.java` — composant Swing historique `SummaryPanel`.
- `desktop-legacy/src/com/vacances/ravtricount/UiUtils.java` — composant Swing historique `UiUtils`.

## 5. Ressources, scripts et infrastructure

- `backend-api/src/main/resources/application.yml` — profil local H2.
- `backend-api/src/main/resources/application-beta.yml` — profil PostgreSQL beta.
- `backend-api/src/main/resources/application-prod.yml` — profil production.
- `backend-api/src/main/resources/db/migration/` — migrations Flyway V1 à V4.
- `backend-api/src/main/resources/logback-spring.xml` — format des journaux.
- `.env.example` — unique modèle de variables locales.
- `backend-api/run-beta.*` — lancement beta durci.
- `infra/docker-compose.yml` — stack conteneurisée.
- `infra/nginx.example.conf` — reverse proxy/TLS/rate limits d’exemple.
- `scripts/validate-all.*` — validation transversale.
- `scripts/security-scan.*` — hygiène et secrets.
- `scripts/backup-postgres.sh` et `restore-postgres.sh` — sauvegarde/restauration.
- `.github/workflows/ci.yml` — intégration continue.

## 6. Tests

- `backend-api/src/test/java/fr/achabitation/api/AchabitationApiIntegrationTest.java`
- `backend-api/src/test/java/fr/achabitation/api/PostgresIntegrationSmokeTest.java`
- `backend-api/src/test/java/fr/achabitation/application/AuthServiceTest.java`
- `backend-api/src/test/java/fr/achabitation/application/EntityMapperTest.java`
- `backend-api/src/test/java/fr/achabitation/domain/BalanceCalculatorTest.java`
- `backend-api/src/test/java/fr/achabitation/domain/model/PresencePeriodTest.java`
- `backend-api/src/test/resources/application-test.yml`
- `frontend-web/tests/e2e/achabitation.e2e.spec.js`
- `frontend-web/tests/frontend-expenses.test.mjs`
- `frontend-web/tests/frontend-flow.test.mjs`
- `frontend-web/tests/frontend-smoke.test.mjs`
- `frontend-web/tests/frontend-ui-structure.test.mjs`
- `mobile-android/app/src/test/java/fr/achabitation/mobile/AchabitationApiTest.kt`
- `mobile-android/app/src/test/java/fr/achabitation/mobile/ApiExceptionTest.kt`
- `mobile-android/app/src/test/java/fr/achabitation/mobile/MainViewModelSessionTest.kt`
- `mobile-android/app/src/test/java/fr/achabitation/mobile/ParsingTest.kt`
