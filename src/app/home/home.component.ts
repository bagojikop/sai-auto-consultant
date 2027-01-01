import { DOCUMENT, CommonModule } from '@angular/common';
import { Component, HostListener, Inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { Lang, ServiceCategoryContent, SiteTranslation, TRANSLATIONS } from '../i18n/translations';

const LANG_STORAGE_KEY = 'sai_auto_lang';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  lang: Lang = 'mr';
  menuOpen = false;
  showScrollTop = false;
  formData = { name: '', phone: '', service: '', message: '' };
  formSubmitted = false;

  readonly phone1 = '9422041251';
  readonly email = 'saiauto1100@gmail.com';
  readonly mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Mahalaxmi+Chambers+Vakhar+Bhag+Sangli+416416';
  readonly currentYear = new Date().getFullYear();

  constructor(
    private readonly meta: Meta,
    private readonly titleService: Title,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  get t(): SiteTranslation {
    return TRANSLATIONS[this.lang];
  }

  get whatsappUrl(): string {
    return `https://wa.me/91${this.phone1}?text=${encodeURIComponent(this.t.floating.waGreeting)}`;
  }

  ngOnInit(): void {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'mr' || saved === 'en') {
        this.lang = saved;
      }
    } catch {
      // Ignore storage access restrictions
    }
    this.applyLanguageMetadata();
  }

  setLang(nextLang: Lang): void {
    if (this.lang === nextLang) return;
    this.lang = nextLang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access restrictions
    }
    this.applyLanguageMetadata();
  }

  private applyLanguageMetadata(): void {
    this.document.documentElement.lang = this.lang;
    this.titleService.setTitle(this.t.pageTitle);
    this.meta.updateTag({ name: 'description', content: this.t.hero.desc });
  }

  toggleMenu(): void { this.menuOpen = !this.menuOpen; }
  closeMenu(): void { this.menuOpen = false; }

  @HostListener('window:resize', ['$event'])
  onResize(event: UIEvent): void {
    const win = event.target as Window | null;
    if (win && win.innerWidth > 768 && this.menuOpen) {
      this.menuOpen = false;
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.showScrollTop = window.pageYOffset > 400;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  scrollTo(sectionId: string): void {
    this.closeMenu();
    const el = this.document.getElementById(sectionId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  getServiceWhatsAppUrl(serviceTitle: string): string {
    const text = `${this.t.floating.waServicePrefix}${serviceTitle}${this.t.floating.waServiceSuffix}`;
    return `https://wa.me/91${this.phone1}?text=${encodeURIComponent(text)}`;
  }

  inquireService(cat: ServiceCategoryContent): void {
    this.formData.service = cat.formValue;
    this.scrollTo('contact');
  }

  onSubmit(): void {
    if (!this.formData.name || !this.formData.phone) return;
    this.formSubmitted = true;
    const fw = this.t.formWa;
    const text = `${fw.greeting} ${this.formData.name}. ${fw.phone}: ${this.formData.phone}. ${fw.service}: ${this.formData.service || fw.defaultService}. ${fw.message}: ${this.formData.message || '-'}`;
    const waUrl = `https://wa.me/91${this.phone1}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
    setTimeout(() => {
      this.formSubmitted = false;
      this.formData = { name: '', phone: '', service: '', message: '' };
    }, 3000);
  }
}
