import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Course } from '../models/catalog.models';
import { CatalogService } from './catalog.service';
import { ToastService } from './toast.service';

/** Ações de compartilhamento: copiar link e exportar os cursos em CSV. */
@Injectable({ providedIn: 'root' })
export class ShareService {
  private readonly doc = inject(DOCUMENT);
  private readonly catalog = inject(CatalogService);
  private readonly toast = inject(ToastService);

  async copyLink(url = this.doc.location.href): Promise<void> {
    try {
      await navigator.clipboard.writeText(url);
      this.toast.show('Link copiado para a área de transferência', 'link');
    } catch {
      this.toast.show('Não foi possível copiar o link', 'alert');
    }
  }

  exportCsv(courses: Course[] = this.catalog.chronological): void {
    const header = ['Curso', 'Área', 'Tecnologia', 'Trilha', 'Início', 'Conclusão', 'Horas'];
    const rows = courses.map((c) => [
      c.title,
      this.catalog.areas[c.area].label,
      this.catalog.tech[c.tech].label,
      c.track ? this.catalog.track(c.track)!.name : 'Avulso',
      c.start,
      c.end,
      String(c.hours),
    ]);
    const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const csv = '\uFEFF' + [header, ...rows].map((r) => r.map(escape).join(';')).join('\r\n');

    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = this.doc.createElement('a');
    a.href = url;
    a.download = 'certificacoes-daniel-tomazi.csv';
    a.click();
    URL.revokeObjectURL(url);
    this.toast.show(`${courses.length} cursos exportados em CSV`, 'download');
  }
}
