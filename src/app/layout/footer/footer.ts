import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/services/catalog.service';
import { ShareService } from '../../core/services/share.service';
import { UiService } from '../../core/services/ui.service';
import { Icon } from '../../shared/components/icon/icon';
import { IconName } from '../../shared/components/icon/icons';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Icon],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly catalog = inject(CatalogService);
  protected readonly share = inject(ShareService);
  protected readonly ui = inject(UiService);
  protected readonly year = new Date().getFullYear();

  protected readonly socials = computed(() => {
    const l = this.catalog.profile.links;
    const items: { href: string; label: string; icon: IconName }[] = [];
    if (l.github) items.push({ href: l.github, label: 'GitHub', icon: 'github' });
    if (l.linkedin) items.push({ href: l.linkedin, label: 'LinkedIn', icon: 'linkedin' });
    if (l.email) items.push({ href: `mailto:${l.email}`, label: 'E-mail', icon: 'mail' });
    return items;
  });

  protected toTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
