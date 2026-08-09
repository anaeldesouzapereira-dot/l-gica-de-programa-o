// Exercício: L01A
{
  let a = 30;
  let b = (9 * Number(a) + 160) / 5;

  console.log("A temperatura em fahrenheit é: " + b);
  console.log("");
}

// Exercício: LO1B
{
  let a = 86;
  let b = (a - 32) * (5 / 9);

  console.log("A temperatura em Celsius é: " + b);
  console.log("");
}

// Exercício: L01C
{
  let raio = 10;
  let altura = 15;
  let pi = 3.14159;

  let volume = pi * (raio * raio) * altura;

  console.log("O volume da lata de Óleo é " + volume);
  console.log("");
}

// Exercício: L01D
{
  let tempo = 2;
  let velocidade = 80;

  let distancia = tempo * velocidade;
  let litrosUsados = distancia / 12;

  console.log("Velocidade média: " + velocidade + " km/h");
  console.log("Tempo gasto: " + tempo + " horas");
  console.log("Distância percorrida: " + distancia + " km");
  console.log("Litros usados: " + litrosUsados + " L");
  console.log("");
}

// Exercício: L01E
{
  let valor = 100;
  let taxa = 10;
  let tempo = 4;

  let prestacao = valor + (valor * (taxa / 100) * tempo);

  console.log("O valor da prestação em atraso é: R$ " + prestacao);
  console.log("");
}

// Exercício: L01F
{
  let a = 10;
  let b = 20;

  let temporario = a;
  a = b;
  b = temporario;

  console.log("O valor de A é: " + a);
  console.log("O novo valor de B é: " + b);
  console.log("");
}

// Exercício: L01G
{
  let a = 1;
  let b = 2;
  let c = 3;
  let d = 4;

  let somaAB = a + b;
  let somaAC = a + c;
  let somaAD = a + d;
  let somaBC = b + c;
  let somaBD = b + d;
  let somaCD = c + d;

  let multAB = a * b;
  let multAC = a * c;
  let multAD = a * d;
  let multBC = b * c;
  let multBD = b * d;
  let multCD = c * d;

  console.log("=== Somas ===");
  console.log("A + B = " + somaAB);
  console.log("A + C = " + somaAC);
  console.log("A + D = " + somaAD);
  console.log("B + C = " + somaBC);
  console.log("B + D = " + somaBD);
  console.log("C + D = " + somaCD);

  console.log("=== MULTIPLICAÇÕES ===");
  console.log("A * B = " + multAB);
  console.log("A * C = " + multAC);
  console.log("A * D = " + multAD);
  console.log("B * C = " + multBC);
  console.log("B * D = " + multBD);
  console.log("C * D = " + multCD);
  console.log("");
}

// Exercício: L01H
{
  let comprimento = 10;
  let largura = 5;
  let altura = 2;

  let volume = comprimento * largura * altura;

  console.log("Comprimento: " + comprimento + " cm");
  console.log("Largura: " + largura + " cm");
  console.log("Altura: " + altura + " cm");
  console.log("Volume da caixa: " + volume + " cm³");
  console.log("");
}

// Exercício: L01I
{
  let a = 8;
  let b = 3;

  let diferenca = a - b;
  let resultado = diferenca * diferenca;

  console.log("Valor de A: " + a);
  console.log("Valor de B: " + b);
  console.log("Diferença (A - B): " + diferenca);
  console.log("Quadrado da diferença: " + resultado);
  console.log("");
}

// Exercício: L01J
{
  let cotacaoDolar = 5.00;
  let quantidadeDolar = 50;

  let valorEmReais = quantidadeDolar * cotacaoDolar;

  console.log("Quantidade em dólares: US$ " + quantidadeDolar);
  console.log("Cotação do dólar: R$ " + cotacaoDolar);
  console.log("Valor convertido para reais: R$ " + valorEmReais);
  console.log("");
}

// Exercício: L01K
{
  let cotacaoDolar = 5.00;
  let quantidadeReal = 250;

  let valorEmDolar = quantidadeReal / cotacaoDolar;

  console.log("Quantidade em reais: R$ " + quantidadeReal);
  console.log("Cotação do dólar: R$ " + cotacaoDolar);
  console.log("Valor convertido para dólares: US$ " + valorEmDolar);
  console.log("");
}

// Exercício: L01L
{
  let a = 2;
  let b = 4;
  let c = 6;

  let somaDosQuadrados = (a * a) + (b * b) + (c * c);

  console.log("Valor de A: " + a);
  console.log("Valor de B: " + b);
  console.log("Valor de C: " + c);
  console.log("Soma dos quadrados: " + somaDosQuadrados);
  console.log("");
}

// Exercício: L01M
{
  let a = 3;
  let b = 6;
  let c = 9;

  let soma = a + b + c;
  let resultado = soma * soma;

  console.log("Valor de A: " + a);
  console.log("Valor de B: " + b);
  console.log("Valor de C: " + c);
  console.log("Soma (A + B + C): " + soma);
  console.log("Quadrado da soma: " + resultado);
}