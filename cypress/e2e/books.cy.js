//тесты из лекции

describe("log in account", () => {
  it("page display", () => {
    cy.visit("/");
    cy.get(".text-light").should("be.visible");
  });

  it("successful login", () => {
    cy.visit("/");
    cy.login("bropet@mail.ru", "123");
    cy.contains("Добро пожаловать bropet@mail.ru").should("be.visible");
  });

  it("unsuccessful authorization", () => {
    cy.visit("/");
    cy.login("m", "123");
    cy.get("#mail")
      .then(($el) => $el[0].checkValidity())
      .should("be.false");
  });
});

//тесты на проверку функционала приложения 
describe("website functionality", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.login("bropet@mail.ru", "123");
  });

  it("add a book", () => {
    cy.addBooks(
      "Норвежский лес",
      "Это лирическая проза о юности, утрате, внутреннем кризисе и поиске смысла жизни.",
      "Харуки Мураками"
    );
    cy.contains("Норвежский лес").should("be.visible");
  });

  it("add a book to favorites", () => {
    cy.get(
      '[href="book/26959f5e-c7d8-43a6-97a5-8c7c93818639"] > .h-100 > .card-footer > .btn'
    ).click();
    cy.get(".font-weight-bold").click();
    cy.contains("Норвежский лес").should("be.visible");
  });

  it("dowland the book", () => {
    cy.get(
      '[href="book/78df144f-3574-437f-9ffd-a2c7d5821fea"] > .h-100 > .card-body'
    ).click();
    cy.get(".col-md-7 > .btn").should("be.visible");
  });
});
