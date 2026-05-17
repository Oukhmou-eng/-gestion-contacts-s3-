// stats-contacts.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../contact';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-stats-contacts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats-contacts.html',
})
export class StatsContacts implements OnInit {
  contacts: Contact[] = [];

  // Le MÊME service est injecté — même instance singleton
  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.contacts = this.contactService.getAll();
  }

  get totalActifs(): number {
    return this.contacts.filter(c => c.actif).length;
  }

  get tauxActivite(): number {
    if (this.contacts.length === 0) return 0;
    return Math.round((this.totalActifs / this.contacts.length) * 100);
  }

  get scoreMoyen(): number {
    if (this.contacts.length === 0) return 0;
    const total = this.contacts.reduce((sum, c) => sum + c.score, 0);
    return Math.round(total / this.contacts.length);
  }

  // Couleur dynamique selon le taux d'activité
  get couleurBarre(): string {
    if (this.tauxActivite >= 70) return '#4CAF50';
    if (this.tauxActivite >= 40) return '#FF9800';
    return '#F44336';
  }
}