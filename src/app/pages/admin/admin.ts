import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class AdminComponent implements OnInit {
  produtos: any[] = []; 
  
  produtoAtual: any = { 
    id: '', 
    name: '', 
    brand: '', 
    gender: 'Masculino', 
    price: null, 
    stock: null, 
    imageUrl: '', 
    rating: 4.5 
  };

  isEditing = false;

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.carregarProdutos();
  }

  carregarProdutos() {
    this.productService.getProducts().subscribe((dados) => {
      this.produtos = [...dados];
      this.cdr.detectChanges();
    });
  }

  salvarProduto() {
    if (!this.produtoAtual.name || !this.produtoAtual.price) {
      alert('Preencha pelo menos o Nome e o Preço!');
      return;
    }

    if (this.isEditing) {
      this.productService.updateProduct(this.produtoAtual).subscribe(() => {
        alert('Produto atualizado com sucesso!');
        this.limparFormulario();
        this.carregarProdutos(); 
      });
    } else {
      if (this.produtoAtual.id === '') {
        delete this.produtoAtual.id;
      }
      this.productService.saveProduct(this.produtoAtual).subscribe(() => {
        alert('Produto cadastrado com sucesso!');
        this.limparFormulario();
        this.carregarProdutos(); 
      });
    }
  }

  prepararEdicao(produto: any) {
    this.produtoAtual = { ...produto }; 
    this.isEditing = true;
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  }

  excluirProduto(id: any) {
    if(confirm('Excluir definitivamente este tênis?')) {
      this.productService.deleteProduct(id).subscribe(() => {
        this.carregarProdutos();
      });
    }
  }

  cancelarEdicao() {
    this.limparFormulario();
  }

  limparFormulario() {
    this.produtoAtual = { id: '', name: '', brand: '', gender: 'Masculino', price: null, stock: null, imageUrl: '', rating: 4.5 };
    this.isEditing = false;
    this.cdr.detectChanges();
  }
}