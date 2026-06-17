Feature: Gestão de entregas

  Scenario: Loja cria entrega e motorista conclui rota
    Given existe uma loja cadastrada no DeliveryFlow
    And existe um motorista cadastrado no DeliveryFlow
    When a loja cria uma entrega crítica
    And o motorista aceita a entrega
    And o motorista marca a entrega como entregue
    Then a entrega deve ficar entregue e vinculada ao motorista
