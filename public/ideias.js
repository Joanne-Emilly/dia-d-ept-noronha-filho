const formIdeia = document.getElementById("ideia");
let envio;
formIdeia.addEventListener("submit", async event => {
  event.preventDefault();
  const campo = document.getElementById("resposta");
  const status = document.getElementById("retorno-ideia");
  const botao = formIdeia.querySelector("button");
  const ideia = campo.value.trim();
  if (!ideia) { status.textContent = "Escreva sua ideia antes de enviar."; campo.focus(); return; }
  if (!envio || envio.ideia !== ideia) envio = {id:crypto.randomUUID(), ideia};
  botao.disabled = true;
  campo.readOnly = true;
  status.textContent = "Enviando…";
  try {
    const resposta = await fetch("/api/ideias", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(envio)});
    if (!resposta.ok) throw Error();
    status.textContent = "Sua ideia foi recebida. Obrigada por participar!";
    formIdeia.reset();
    envio = null;
  } catch { status.textContent = "Não foi possível confirmar o envio. Tente novamente."; }
  finally { campo.readOnly = false; botao.disabled = false; }
});