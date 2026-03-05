import { use } from 'react';

export default function MessageComponent({messagePromise}) {
    const message = use(messagePromise);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', textAlign: 'center', position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)'}}>
      <h3>Сповіщення від сервера</h3>
      <p>{message}</p>
    </div>
  );
}