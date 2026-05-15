import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { PokemonService, PokemonDetail } from '../../services/pokemon.service';

@Component({
  selector: 'app-pokemon-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pokemon-detail.component.html',
  styleUrls: ['./pokemon-detail.component.css']
})
export class PokemonDetailComponent implements OnInit {
  pokemon: PokemonDetail | null = null;
  loading = true;
  error: string | null = null;
  pokemonName: string = '';

  constructor(
    private route: ActivatedRoute,
    private pokemonService: PokemonService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.pokemonName = params['name'];
      this.loadPokemonDetail(this.pokemonName);
    });
  }

  loadPokemonDetail(name: string): void {
    this.loading = true;
    this.error = null;
    this.pokemonService.getPokemonDetail(name).subscribe({
      next: (data: PokemonDetail) => {
        this.pokemon = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = `Failed to load details for ${name}. Please try again.`;
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }
}
