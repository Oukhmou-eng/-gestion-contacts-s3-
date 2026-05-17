// formulaire-contact.ts
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-formulaire-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulaire-contact.html',
})
export class FormulaireContact {
  // Émet le contact créé vers le composant parent
  @Output() contactAjoute = new EventEmitter<Contact>();

  // Modèle lié au formulaire via [(ngModel)]
  nouveau: Contact = {
    nom: '',
    email: '',
    actif: true,
    score: 10,
    role: 'user'
  };

  ajouter(): void {
    if (!this.nouveau.nom.trim() || !this.nouveau.email.trim()) {
      alert('Nom et email sont obligatoires.');
      return;
    }

    // Émettre une copie du contact vers le parent
    this.contactAjoute.emit({ ...this.nouveau });

    // Réinitialiser le formulaire
    this.nouveau = {
      nom: '',
      email: '',
      actif: true,
      score: 10,
      role: 'user'
    };
  }
}