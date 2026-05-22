import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-masculino',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './masculino.html',
  styleUrl: './masculino.css'
})
export class MasculinoComponent implements OnInit {
  products: any[] = [];
  tituloPagina: string = 'Tênis Masculino';

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.productService.getProducts().subscribe((dados) => {
      this.products = dados.filter(p => p.gender === 'Masculino' || p.gender === 'Unissex');
      this.cdr.detectChanges();
    });
  }
}