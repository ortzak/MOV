import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-feminino',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './feminino.html',
  styleUrl: './feminino.css'
})
export class FemininoComponent implements OnInit {
  products: any[] = [];
  tituloPagina: string = 'Tênis Feminino';

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.productService.getProducts().subscribe((dados) => {
      this.products = dados.filter(p => p.gender === 'Feminino' || p.gender === 'Unissex');
      this.cdr.detectChanges();
    });
  }
}