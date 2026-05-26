import { Injectable, signal, computed } from '@angular/core';

export interface Product {
  name: string;
  desc: string;
  price: number;
  img?: string;
  icon: string;
  category: string;
}

@Injectable({
  providedIn: 'root'
})
export class CatalogService {
  private baseProducts: Product[] = [
    { name: 'PRODUCTS.YERBA.NAME', desc: 'PRODUCTS.YERBA.DESC', price: 2500, icon: 'leaf', category: 'almacen' },
    { name: 'PRODUCTS.SUGAR.NAME', desc: 'PRODUCTS.SUGAR.DESC', price: 1210, icon: 'package-2', category: 'almacen' },
    { name: 'PRODUCTS.OIL.NAME', desc: 'PRODUCTS.OIL.DESC', price: 1820, icon: 'droplets', category: 'almacen' },
    { name: 'PRODUCTS.PASTA.NAME', desc: 'PRODUCTS.PASTA.DESC', price: 930, icon: 'utensils', category: 'almacen' },
    { name: 'PRODUCTS.SOAP.NAME', desc: 'PRODUCTS.SOAP.DESC', price: 5540, icon: 'waves', category: 'limpieza' },
    { name: 'PRODUCTS.BLEACH.NAME', desc: 'PRODUCTS.BLEACH.DESC', price: 850, icon: 'flask-conical', category: 'limpieza' },
    { name: 'PRODUCTS.SHAMPOO.NAME', desc: 'PRODUCTS.SHAMPOO.DESC', price: 2160, icon: 'sparkles', category: 'higiene' },
    { name: 'PRODUCTS.DEODORANT.NAME', desc: 'PRODUCTS.DEODORANT.DESC', price: 1570, icon: 'wind', category: 'higiene' }
  ];

  // Generamos 80 productos para tener 10 páginas de 8 productos cada una
  private products = signal<Product[]>(
    Array.from({ length: 80 }, (_, i) => ({
      ...this.baseProducts[i % this.baseProducts.length],
      price: this.baseProducts[i % this.baseProducts.length].price + (i * 10)
    }))
  );

  searchQuery = signal<string>('');
  selectedCategory = signal<string>('todos');
  currentPage = signal<number>(1);
  itemsPerPage = 8;

  filteredProducts = computed(() => {
    const query = this.searchQuery().toLowerCase();
    const category = this.selectedCategory();
    
    return this.products().filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(query) || 
                            product.desc.toLowerCase().includes(query);
      const matchesCategory = category === 'todos' || product.category === category;
      return matchesSearch && matchesCategory;
    });
  });

  paginatedProducts = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.filteredProducts().slice(start, end);
  });

  totalPages = computed(() => {
    return Math.ceil(this.filteredProducts().length / this.itemsPerPage);
  });

  setSearchQuery(query: string) {
    this.searchQuery.set(query);
    this.currentPage.set(1); // Reset a primera página al buscar
  }

  setCategory(category: string) {
    this.selectedCategory.set(category);
    this.currentPage.set(1); // Reset a primera página al filtrar
  }

  setPage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
