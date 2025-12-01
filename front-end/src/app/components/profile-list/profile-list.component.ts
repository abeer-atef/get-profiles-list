import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserProfileService, UserProfile } from '../../services/user-profile.service';

@Component({
  selector: 'app-profile-list',
  imports: [CommonModule],
  templateUrl: './profile-list.component.html',
  styleUrl: './profile-list.component.css'
})
export class ProfileListComponent {
  profiles: UserProfile[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(private profileService: UserProfileService) { }

  ngOnInit(): void {
    this.loadProfiles();
  }

  loadProfiles(): void {
    this.profileService.getProfiles().subscribe({
      next: (data) => {
        this.profiles = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load user profiles.';
        this.loading = false;
        console.error('Error loading profiles:', err);
      }
    });
}
}
