function calcular() {
  const precoKg = parseFloat(document.getElementById('precoFilamento').value);
  const gramas = parseFloat(document.getElementById('gramas').value);
  const horas = parseFloat(document.getElementById('horas').value);
  const energia = parseFloat(document.getElementById('energia').value);
  const potencia = parseFloat(document.getElementById('potencia').value);
  const lucro = parseFloat(document.getElementById('lucro').value);

  const custoFilamento = (precoKg / 1000) * gramas;
  const consumoKwh = (potencia / 1000) * horas;
  const custoEnergia = consumoKwh * energia;

  const custoTotal = custoFilamento + custoEnergia;
  const precoFinal = custoTotal * (1 + lucro / 100);

  document.getElementById('resultado').innerText =
    `Custo total: R$ ${custoTotal.toFixed(2)} | Preço de venda: R$ ${precoFinal.toFixed(2)}`;
}
