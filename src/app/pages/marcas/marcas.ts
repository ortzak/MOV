import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product'; 

@Component({
  selector: 'app-marcas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './marcas.html',
  styleUrl: './marcas.css',
})
export class MarcasComponent implements OnInit {
  brands: any[] = [];
  tituloPagina: string = 'Marcas';

  logosMarcas: { [key: string]: string } = {
    'nike': 'https://artwalk.vtexassets.com/assets/vtex/assets-builder/artwalk.store-theme/7.6.12/img/brands/brand-1___0df4ea43d6d4d6360c0175f3f45bf28a.svg',
    'air jordan': 'https://artwalk.vtexassets.com/assets/vtex.file-manager-graphql/images/f4f7021f-f519-4d98-b119-09df8fb22065___af24c6cc97db6905cb81967d4f6a1a44.svg',
    'adidas': 'https://artwalk.vtexassets.com/assets/vtex.file-manager-graphql/images/5a14ab1d-d9ad-454a-a95f-e95ce1d82135___78e9105681ad240b00b580cb7c943ad9.svg',
    'puma': 'https://artwalk.vtexassets.com/assets/vtex/assets-builder/artwalk.store-theme/7.6.12/img/brands/brand-7___6acb82fabf3913d7d1e919d4b5eccda9.svg',
    'vans': 'https://upload.wikimedia.org/wikipedia/commons/9/91/Vans-logo.svg',
    'asics': 'https://artwalk.vtexassets.com/assets/vtex.file-manager-graphql/images/112703fe-fcf9-49c2-9068-97e474916b85___ec97ad367a9e4e1aac4795d93a3b6448.svg',
    'new balance': 'https://artwalk.vtexassets.com/assets/vtex/assets-builder/artwalk.store-theme/7.6.12/img/brands/brand-5___14cd35cf1f63a9542e31562df9dd75fe.svg'
  };

  getLogo(brandName: string): string | undefined {
    const nameLower = brandName.toLowerCase();
    return this.logosMarcas[nameLower];
  }

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.productService.getProducts().subscribe((allProducts) => {
      const brandMap = new Map<string, any>();

      allProducts.forEach((p: any) => {
        if (p.brand) {
          const key = p.brand.toLowerCase().trim(); 
          
          if (brandMap.has(key)) {
            brandMap.get(key).count++;
          } else {
            brandMap.set(key, {
              name: p.brand, 
              count: 1
            });
          }
        }
      });

      this.brands = Array.from(brandMap.values());
      this.cdr.detectChanges();
    });
  }
}