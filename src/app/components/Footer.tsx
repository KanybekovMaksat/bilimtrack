import { Separator } from "./ui/separator";
import { Phone, Mail, MapPin } from "lucide-react";

/** Единые тексты документов — на bilimtrack.com. */
const TERMS_URL = "https://bilimtrack.com/terms-of-service";
const OFFER_URL = "https://bilimtrack.com/terms-of-service#plus";
const PRIVACY_URL = "https://bilimtrack.com/privacy-policy";

const LEGAL_DETAILS =
  "ОсОО «Баштап», ИНН 02204202610480, ОКПО 34884513, Кыргызская Республика, г. Бишкек, Свердловский район, ул. Чокана Валиханова, д. 2/9, 32";

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <img src="./logo.svg" alt="" />
              </div>
              <span className="font-semibold text-xl">Bilimtrack</span>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <a href="tel:+996600051151" className="flex items-center gap-2 hover:text-foreground transition-colors">
                <Phone className="h-4 w-4" />
                +996 600 051 151
              </a>
              <a href="mailto:support@bilimtrack.com" className="flex items-center gap-2 hover:text-foreground transition-colors">
                <Mail className="h-4 w-4" />
                support@bilimtrack.com
              </a>
              <a href="mailto:info@bashtup.com" className="flex items-center gap-2 hover:text-foreground transition-colors">
                <Mail className="h-4 w-4" />
                info@bashtup.com
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Бишкек, Кыргызстан
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-4">Продукт</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#features" className="hover:text-foreground transition-colors">Возможности</a></li>
              <li><a href="#pricing" className="hover:text-foreground transition-colors">Тарифы</a></li>
              <li><a href="#testimonials" className="hover:text-foreground transition-colors">Отзывы</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">Информация</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#how-we-work" className="hover:text-foreground transition-colors">Как мы работаем</a></li>
              <li><a href="tel:+996600051151" className="hover:text-foreground transition-colors">Связаться с нами</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">Документы</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Пользовательское соглашение</a></li>
              <li><a href={OFFER_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Условия подписки Bilimtrack+</a></li>
              <li><a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Политика конфиденциальности</a></li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground text-center md:text-left">
            <p>© 2026 Bilimtrack. Все права защищены.</p>
            <p className="mt-1 text-xs">{LEGAL_DETAILS}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Соглашение</a>
            <a href={OFFER_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Условия Bilimtrack+</a>
            <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Конфиденциальность</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
