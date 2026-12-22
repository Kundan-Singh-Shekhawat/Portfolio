import { useState } from 'react';

export function TaskTerminal() {
  const [tasks, setTasks] = useState([{name:'Review the API', done:true}, {name:'Write tests', done:false}]);
  const [command, setCommand] = useState('');
  const [message, setMessage] = useState('Choose a command or type one below.');
  function run(input: string) {
    const [action, ...rest] = input.trim().split(/\s+/);
    const arg = rest.join(' ');
    const index = Number(arg) - 1;
    if (action === 'add' && arg) {
      setTasks(current => [...current, {name:arg, done:false}]);
      setMessage('Added ' + arg);
    } else if ((action === 'done' || action === 'delete') && tasks[index]) {
      setTasks(current => action === 'delete' ? current.filter((_,i) => i !== index) :
        current.map((task,i) => i === index ? {...task,done:true} : task));
      setMessage(action === 'delete' ? 'Task deleted' : 'Task completed');
    } else if (action === 'list') setMessage(tasks.length + ' tasks');
    else setMessage('Use add <task>, list, done <number> or delete <number>');
    setCommand('');
  }
  return <form className="terminal" onSubmit={e => {e.preventDefault();run(command)}}>
    <p className="widget-label">taskr / Browser demo</p>
    <ol>{tasks.map((task,i) => <li key={i}>{i+1} · {task.done ? '✓' : '○'} {task.name}</li>)}</ol>
    <div className="command-chips">{['done 2', 'add Deploy app', 'list'].map(hint =>
      <button type="button" key={hint} onClick={() => run(hint)}>{hint}</button>)}</div>
    <p role="status">{message}</p>
    <label>$ <input aria-label="Task command" value={command} maxLength={80} placeholder="Type a command" autoComplete="off" onChange={e => setCommand(e.target.value)} />
      <button className="glass-pill-secondary">Run</button>
    </label>
    <p className="spec-strip">ZERO EXTERNAL DEPS · ATOMIC JSON PERSISTENCE<br />PYTEST SUITE</p>
  </form>;
}
