[
'Date-vdimCalendar',
'HC-SupervisorHierarchyHistory',
'Employee-vCostingProportions',
'HC-PersonSensitiveUnnest',
'Operations-vPortfolioOwnership',
'distinct_quarters',
'Operations-vAccountOwnership',
'Operations-AccountOwnershipDetails',
`Employee-vPersonAssignmentSensitive`,
`HC-WorkArrangementHistory`,
`Location-vdimState`,
`Employee-vFunctionHierarchy`,
`Employee-vWorldCitiesAll`,
'ACP-Employee-vPersonAssignment',
'Employee-PayCodeHours',
'Accounting_ARTransactions'
]
  .forEach(source => declare({
      schema: "EdwBI",
      name: source
    })
  );


  