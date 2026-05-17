// liste-contacts.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact.interface';
import { ContactService } from '../contact';
import { Survol } from '../survol';
import { Highlight } from '../highlight';
import { InitialesPipe } from '../initiales-pipe';
import { MentionPipe } from '../mention-pipe';

@Component({
  selector: 'app-liste-contacts',
  standalone: true,
  imports: [CommonModule, Survol, Highlight, InitialesPipe, MentionPipe],
  templateUrl: './liste-contacts.html',
  styleUrl: './liste-contacts.css',
})
export class ListeContacts implements OnInit {
  contacts: Contact[] = [];
  filtreActif: boolean | null = null;
  today: Date = new Date();

  // Angular INJECTE automatiquement une instance de ContactService
  constructor(private contactService: ContactService) {}

  // Propriété calculée : retourne la liste filtrée
  get contactsFiltres(): Contact[] {
    if (this.filtreActif === null) return this.contacts;
    return this.contacts.filter(c => c.actif === this.filtreActif);
  }

  ngOnInit(): void {
    // Charger les données depuis le service
    this.contacts = this.contactService.getAll();
  }

  supprimer(email: string): void {
    this.contactService.supprimer(email);
    // Rafraîchir la liste
    this.contacts = this.contactService.getAll();
  }

  toggleActif(email: string): void {
    this.contactService.toggleActif(email);
    this.contacts = this.contactService.getAll();
  }
}