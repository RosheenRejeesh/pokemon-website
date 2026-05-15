import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PokemonService, PokemonListResponse } from '../../services/pokemon.service';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pokemon-list.component.html',
  styleUrls: ['./pokemon-list.component.css']
})
export class PokemonListComponent implements OnInit {
  pokemonList: any[] = [];
  loading = true;
  error: string | null = null;
  currentOffset = 0;
  limit = 20;

  constructor(private pokemonService: PokemonService) { }

  ngOnInit(): void {
    this.loadPokemon();
  }

  loadPokemon(): void {
    this.loading = true;
    this.pokemonService.getPokemonList(this.limit, this.currentOffset).subscribe({
      next: (response: PokemonListResponse) => {
        this.pokemonList = response.results;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load Pokemon. Please try again.';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  nextPage(): void {
    this.currentOffset += this.limit;
    this.loadPokemon();
  }

  previousPage(): void {
    if (this.currentOffset > 0) {
      this.currentOffset -= this.limit;
      this.loadPokemon();
    }
  }

  getPokemonId(url: string): string {
    const parts = url.split('/');
    return parts[parts.length - 2];
  }
}
