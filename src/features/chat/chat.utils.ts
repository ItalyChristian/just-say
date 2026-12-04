import { READ_STATE_EVENT, READ_STATE_KEY } from "./chat.constants";

export function getReadStateSnapshot() {
  try {
    return localStorage.getItem(READ_STATE_KEY) ?? "{}";
  } catch (error) {
    console.error("Erro ao acessar o estado de leitura das mensagens", error);
    return "{}";
  }
}

export function subscribeToReadState(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(READ_STATE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(READ_STATE_EVENT, onChange);
  };
}
