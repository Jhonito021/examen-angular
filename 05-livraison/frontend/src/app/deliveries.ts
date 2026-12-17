import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { ApiRecord, LivraisonApi } from './api';
import { AuthService } from './auth';

@Component({
  selector: 'app-deliveries',
  imports: [CommonModule],
  template: `
    <div class="page-heading">
      <div>
        <span class="eyebrow">ESPACE LIVREUR</span>
        <h1>Mes livraisons</h1>
        <p>Consultez les commandes qui vous sont attribuées.</p>
      </div>
    </div>

    @if (loading()) { <div class="loading-card">Chargement…</div> }
    @else if (error()) { <div class="alert error">{{ error() }}</div> }
    @else if (orders().length) {
      <div class="delivery-grid">
        @for (order of orders(); track order['id']) {
          <section class="panel delivery-card">
            <div class="panel-heading">
              <div>
                <h2>{{ order['number'] }}</h2>
                <p>{{ humanize(order['priority']) }}</p>
              </div>
              <span class="badge badge info">À confirmer</span>
            </div>
            <div class="detail-grid">
              <div class="detail-item"><span>Collecte</span><strong>{{ order['pickupAddress'] }}</strong></div>
              <div class="detail-item"><span>Livraison</span><strong>{{ order['deliveryAddress'] }}</strong></div>
              <div class="detail-item"><span>Zone</span><strong>{{ order['zone'] }}</strong></div>
              <div class="detail-item"><span>Poids</span><strong>{{ order['weight'] }} kg</strong></div>
            </div>
            <div class="delivery-actions">
              <button class="button primary" type="button" (click)="confirm(order)">Confirmer</button>
              <button class="button danger" type="button" (click)="refuse(order)">Refuser</button>
            </div>
          </section>
        }
      </div>
    } @else {
      <div class="empty-state"><div class="empty-icon">✓</div><h3>Aucune commande à confirmer</h3>
        <p>Vous serez informé ici lorsqu’une nouvelle livraison vous sera attribuée.</p>
      </div>
    }
  `
})
export class DeliveriesPage implements OnInit {
  private readonly api = inject(LivraisonApi);
  protected readonly auth = inject(AuthService);
  protected readonly orders = signal<ApiRecord[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal('');

  ngOnInit(): void {
    this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.error.set('');
    this.api.myDeliveries().subscribe({
      next: orders => { this.orders.set(orders); this.loading.set(false); },
      error: () => { this.error.set('Impossible de charger vos commandes.'); this.loading.set(false); }
    });
  }

  protected async confirm(order: ApiRecord): Promise<void> {
    const id = Number(order['id']);
    const confirmation = await Swal.fire({
      icon: 'question', title: 'Confirmer cette commande ?',
      showCancelButton: true, confirmButtonText: 'Confirmer', cancelButtonText: 'Annuler'
    });
    if (!confirmation.isConfirmed) return;
    this.api.confirmDelivery(id).subscribe({
      next: () => { void Swal.fire({ icon: 'success', title: 'Commande confirmée', timer: 1300, showConfirmButton: false }); this.load(); },
      error: () => this.error.set('Impossible de confirmer cette commande.')
    });
  }

  protected async refuse(order: ApiRecord): Promise<void> {
    const id = Number(order['id']);
    const confirmation = await Swal.fire({
      icon: 'warning', title: 'Refuser cette commande ?',
      text: 'La commande sera remise à disposition pour une nouvelle attribution.',
      showCancelButton: true, confirmButtonText: 'Refuser', cancelButtonText: 'Annuler',
      confirmButtonColor: '#dc4d57'
    });
    if (!confirmation.isConfirmed) return;
    this.api.refuseDelivery(id).subscribe({
      next: () => { void Swal.fire({ icon: 'success', title: 'Commande refusée', timer: 1300, showConfirmButton: false }); this.load(); },
      error: () => this.error.set('Impossible de refuser cette commande.')
    });
  }

  protected humanize(value: unknown): string {
    return String(value ?? '').replaceAll('_', ' ').toLowerCase()
      .replace(/(^| )\S/g, letter => letter.toUpperCase());
  }
}
