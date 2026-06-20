// https://on.cypress.io/api

describe('Vehicle Registration', () => {
  beforeEach(() => {
    cy.intercept('GET', 'http://localhost:5142/vehicles', [])
    cy.visit('/')
    // Clear localStorage before each test to start fresh
    cy.window().then((win) => {
      win.localStorage.clear()
    })
    cy.reload()
  })

  it('should add a vehicle and verify it appears in the list', () => {
    const testVehicle = {
      type: 'car',
      make: 'Honda',
      model: 'Civic',
      color: 'Blue',
      licensePlate: 'ABC123',
      ownerName: 'Jane Smith',
    }

    // Verify the form is visible
    cy.contains('h1', '🚗 Vehicle Registration').should('be.visible')
    cy.contains('h2', 'Add Vehicle').should('be.visible')

    // Fill out the vehicle form
    cy.get('#type').select(testVehicle.type)
    cy.get('#make').type(testVehicle.make)
    cy.get('#model').type(testVehicle.model)
    cy.get('#color').type(testVehicle.color)
    cy.get('#ownerName').type(testVehicle.ownerName)
    cy.get('#licensePlate').type(testVehicle.licensePlate)

    // Submit the form
    cy.contains('button', 'Add Vehicle').click()

    // Verify the vehicle appears in the list
    cy.contains(testVehicle.make).should('be.visible')
    cy.contains(testVehicle.model).should('be.visible')
    cy.contains(testVehicle.color).should('be.visible')
    cy.contains(testVehicle.ownerName).should('be.visible')
    cy.contains(testVehicle.licensePlate).should('be.visible')

    // Verify the table structure
    cy.get('.vehicle-item').should('have.length', 1)
    cy.get('.vehicle-item').contains(testVehicle.make)
  })

  it('should add multiple vehicles and verify all appear in the list', () => {
    const vehicle1 = { type: 'car', make: 'Toyota', model: 'Camry', color: 'Silver', licensePlate: 'XYZ789', ownerName: 'John Doe' }
    const vehicle2 = { type: 'truck', make: 'Ford', model: 'F-150', color: 'Red', licensePlate: 'DEF456', ownerName: 'Jane Doe' }

    // Add first vehicle
    cy.get('#type').select(vehicle1.type)
    cy.get('#make').type(vehicle1.make)
    cy.get('#model').type(vehicle1.model)
    cy.get('#color').type(vehicle1.color)
    cy.get('#ownerName').type(vehicle1.ownerName)
    cy.get('#licensePlate').type(vehicle1.licensePlate)
    cy.contains('button', 'Add Vehicle').click()

    // Verify first vehicle appears
    cy.contains(vehicle1.make).should('be.visible')

    // Add second vehicle
    cy.get('#type').select(vehicle2.type)
    cy.get('#make').type(vehicle2.make)
    cy.get('#model').type(vehicle2.model)
    cy.get('#color').type(vehicle2.color)
    cy.get('#ownerName').type(vehicle2.ownerName)
    cy.get('#licensePlate').type(vehicle2.licensePlate)
    cy.contains('button', 'Add Vehicle').click()

    // Verify both vehicles appear in the list
    cy.get('.vehicle-item').should('have.length', 2)
    cy.contains(vehicle1.make).should('be.visible')
    cy.contains(vehicle2.make).should('be.visible')
  })

  it('should clear form fields after adding a vehicle', () => {
    // Fill and submit form
    cy.get('#type').select('car')
    cy.get('#make').type('Honda')
    cy.get('#model').type('Accord')
    cy.get('#color').type('Black')
    cy.get('#ownerName').type('Alex Rivera')
    cy.get('#licensePlate').type('LKJ456')
    cy.contains('button', 'Add Vehicle').click()

    // Verify form is cleared
    cy.get('#make').should('have.value', '')
    cy.get('#model').should('have.value', '')
    cy.get('#color').should('have.value', '')
    cy.get('#ownerName').should('have.value', '')
    cy.get('#licensePlate').should('have.value', '')
  })

  it('should display "No vehicles registered yet" when list is empty', () => {
    cy.contains('No vehicles registered yet').should('be.visible')
    cy.contains('Add your first vehicle above').should('be.visible')
  })
})
