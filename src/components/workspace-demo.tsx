import { useState } from 'react';
import { Check, Plus, ArrowUpRight, ListTodo } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function WorkspaceDemo() {
  const [created, setCreated] = useState(true);
  const [done, setDone] = useState(false);

  return (
    <div className="demo-shell">
      <div className="browser" aria-label="Démonstration illustrative : un message lié à une tâche">
        <div className="workspace">
          <aside className="workspace-sidebar">
            <strong>Atelier collectif <span>⌄</span></strong>
            <p>CANAUX</p>
            <div className="channel"># général</div>
            <div className="channel active"># projet-web</div>
            <div className="channel"># idées-et-inspiration</div>
            <p>MESSAGES DIRECTS</p>
            <div className="channel">Camille Martin</div>
            <div className="channel">Thomas Leroy</div>
          </aside>
          <div className="workspace-main">
            <div className="workspace-heading"><span># projet-web</span><ListTodo size={16} className="text-primary" /></div>
            <div className="message">
              <div className="avatar">CM</div>
              <div>
                <strong>Camille Martin</strong><time>10:42</time>
                <p>Le brief est prêt ! Il reste à <span id="demo-message" className={created && !done ? 'selected-text' : ''}>préparer la maquette pour vendredi.</span></p>
                <p>On se fait un point demain ?</p>
              </div>
            </div>
            <div className="create-task">
              <Button size="sm" variant="outline" onClick={() => { setCreated(!created); setDone(false); }}>
                {created ? <Check /> : <Plus />}{created ? 'Tâche créée' : 'Créer une tâche'}
              </Button>
            </div>
            <div className="message">
              <div className="avatar">TL</div>
              <div><strong>Thomas Leroy</strong><time>10:45</time><p>Parfait, je m’en occupe 👍</p></div>
            </div>
            <div className="message-input">Écrire un message dans projet-web…</div>
          </div>
          <aside className="task-panel">
            <div className="task-panel-header"><strong><ListTodo size={16} className="text-primary" /> Mes tâches</strong><span className="task-count">{created ? 3 : 2}</span></div>
            <div className="task-group">À FAIRE · PROJET WEB</div>
            {created && (
              <label className={`demo-task ${done ? 'done' : ''}`}>
                <input type="checkbox" checked={done} onChange={event => setDone(event.target.checked)} aria-label="Terminer la tâche Préparer la maquette" />
                <span>Préparer la maquette pour vendredi<small>Vendredi · Projet web</small><a className="source-link" href="#demo-message" onClick={event => event.stopPropagation()}><ArrowUpRight size={10} /> Message d’origine</a></span>
              </label>
            )}
            <label className="demo-task"><input type="checkbox" /><span>Valider le brief client<small>Aujourd’hui</small></span></label>
            <label className="demo-task"><input type="checkbox" /><span>Envoyer les éléments graphiques<small>Sans échéance</small></span></label>
          </aside>
        </div>
      </div>
      <p className="demo-caption">Démonstration illustrative · Tâches dans kChat</p>
    </div>
  );
}
