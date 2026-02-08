import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductosService } from '../../services/productos.service';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.scss'
})
export class MenuComponent implements OnInit {
  
  productos: Producto[] = [];

  constructor(
    private productosService: ProductosService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Llamada al Backend de Node.js
    this.productosService.getProductos().subscribe({
      next: (data) => {
        console.log('Datos recibidos de Firebase:', data); //
        this.productos = data; // Asignación de datos a la vista
      },
      error: (err) => {
        console.error('Error al conectar con el servidor de Bananos:', err);
      }
    });
  }

  verificarRegistro(): void {
    alert('¡Excelente elección! 🥤 Por favor, regístrate para completar tu pedido en Bananos Chosica.');
    this.router.navigate(['/registro']);
  }

  imagenError(event: any) {
    // Si la imagen no existe en assets/img, oculta la imagen rota
    event.target.style.display = 'none';
  }
}