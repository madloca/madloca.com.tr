import { Metadata } from "next";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = {
    title: "Kullanım Koşulları",
    description: "madloca Kullanım Koşulları ve hizmetlerimizi kullanma şartları.",
};

export default function TermsPage() {
    return (
        <section className="section-padding">
            <Container>
                <div className="max-w-3xl mx-auto prose dark:prose-invert">
                    <h1>Kullanım Koşulları</h1>
                    <p className="text-muted-foreground">Son güncelleme: Ocak 2025</p>

                    <h2>1. Koşulların Kabulü</h2>
                    <p>
                        madloca&apos;nın web sitesine erişerek veya hizmetlerini kullanarak, bu
                        Kullanım Koşulları&apos;na bağlı olmayı kabul etmiş olursunuz. Bu
                        koşulları kabul etmiyorsanız, lütfen hizmetlerimizi kullanmayınız.
                    </p>

                    <h2>2. Hizmetler</h2>
                    <p>
                        madloca dijital pazarlama, marka, web tasarım ve ilgili hizmetler
                        sunar. Belirli hizmetler, teslim edilecekler, zaman çizelgeleri ve
                        fiyatlandırma bireysel proje tekliflerinde ve sözleşmelerde
                        belirtilecektir.
                    </p>

                    <h2>3. Müşteri Sorumlulukları</h2>
                    <p>Müşteri olarak aşağıdakileri kabul etmiş olursunuz:</p>
                    <ul>
                        <li>Doğru ve eksiksiz bilgi sağlamak</li>
                        <li>Zamanında geri bildirim ve onaylar vermek</li>
                        <li>Sağladığınız tüm materyaller üzerinde haklara sahip olduğunuzdan emin olmak</li>
                        <li>Faturaları kararlaştırılan şartlara göre ödemek</li>
                        <li>Proje gereksinimleri hakkında açıkça iletişim kurmak</li>
                    </ul>

                    <h2>4. Fikri Mülkiyet</h2>
                    <p>
                        Tam ödeme yapıldığında, müşteriler proje sözleşmesinde belirtildiği
                        şekilde nihai teslim edileceklerin mülkiyetini alır. madloca, aksi
                        kararlaştırılmadıkça çalışmayı portföyümüzde sergileme hakkını saklı
                        tutar.
                    </p>
                    <p>
                        Hizmetlerin sunulmasında kullanılan önceden var olan fikri mülkiyet,
                        araçlar ve çerçeveler ilgili sahiplerinin mülkiyetinde kalır.
                    </p>

                    <h2>5. Ödeme Koşulları</h2>
                    <p>
                        Ödeme koşulları bireysel proje tekliflerinde belirtilir. Genel olarak:
                    </p>
                    <ul>
                        <li>Çalışmaya başlamak için %50 depozito gereklidir</li>
                        <li>Kalan bakiye proje tamamlandığında ödenir</li>
                        <li>Aylık retainerlar her ayın başında faturalandırılır</li>
                        <li>Geç ödemeler ek ücretlere tabi olabilir</li>
                    </ul>
                    <p>
                        Ödemeler Türk Lirası (TRY) veya sözleşmede belirtilen para birimi
                        üzerinden yapılır.
                    </p>

                    <h2>6. Revizyonlar ve Değişiklikler</h2>
                    <p>
                        Revizyon turlarının sayısı proje tekliflerinde belirtilir. Ek
                        revizyonlar veya kapsam değişiklikleri ek maliyetlere neden olabilir.
                        Değişiklik talepleri yazılı olarak gönderilmelidir.
                    </p>

                    <h2>7. Gizlilik</h2>
                    <p>
                        Her iki taraf da iş birliği sırasında paylaşılan herhangi bir özel
                        bilgiyi gizli tutmayı kabul eder. Bu yükümlülük, hizmetlerin sona
                        ermesinden sonra da devam eder.
                    </p>

                    <h2>8. Sorumluluk Sınırlaması</h2>
                    <p>
                        madloca&apos;nın sorumluluğu hizmetler için ödenen tutarla sınırlıdır.
                        Dolaylı, arızi veya sonuç olarak ortaya çıkan zararlardan sorumlu
                        değiliz. Hizmetlerimizden belirli iş sonuçları garanti etmiyoruz.
                    </p>

                    <h2>9. Fesih</h2>
                    <p>
                        Her iki taraf da 30 gün önceden yazılı bildirimle hizmetleri
                        sonlandırabilir. Fesih üzerine:
                    </p>
                    <ul>
                        <li>Müşteri, o tarihe kadar tamamlanan işler için ödeme yapar</li>
                        <li>Depozitolar iade edilmez</li>
                        <li>madloca, feshe kadar tamamlanan işleri teslim eder</li>
                    </ul>

                    <h2>10. Mücbir Sebep</h2>
                    <p>
                        Hiçbir taraf, doğal afetler, savaş, terörizm veya hükümet eylemleri
                        dahil olmak üzere makul kontrolleri dışındaki koşulların neden olduğu
                        gecikmelerden sorumlu değildir.
                    </p>

                    <h2>11. Uygulanacak Hukuk</h2>
                    <p>
                        Bu koşullar Türkiye Cumhuriyeti yasalarına tabidir. 6502 sayılı
                        Tüketicinin Korunması Hakkında Kanun ve 6098 sayılı Türk Borçlar
                        Kanunu hükümleri uygulanır. Herhangi bir uyuşmazlık İstanbul
                        mahkemelerinde çözülecektir.
                    </p>

                    <h2>12. Koşullardaki Değişiklikler</h2>
                    <p>
                        Bu koşulları zaman zaman güncelleyebiliriz. Değişikliklerden sonra
                        hizmetlerimizi kullanmaya devam etmeniz, yeni koşulların kabulü
                        anlamına gelir.
                    </p>

                    <h2>13. İletişim</h2>
                    <p>
                        Bu koşullar hakkında sorularınız için lütfen bizimle iletişime geçin:
                    </p>
                    <ul>
                        <li>E-posta: iletisim@madloca.com.tr</li>
                        <li>Adres: İstanbul, Türkiye</li>
                    </ul>
                </div>
            </Container>
        </section>
    );
}
