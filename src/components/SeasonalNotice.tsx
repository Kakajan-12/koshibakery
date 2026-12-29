"use client";

import {useEffect, useState} from "react";
import {usePathname} from "next/navigation";
import Link from "next/link";
import {PartyPopper, X} from "lucide-react";
import {manrope} from "@/app/fonts";

// Объявление от пекарни внизу экрана. Показывается до конца SHOW_UNTIL (по Лондону), закрывается крестиком.
// Для нового объявления — поменяйте ID (чтобы его увидели и те, кто закрыл прошлое), текст и дату.
const NOTICE = {
    id: "nye-2026",
    showUntil: "2026-12-31", // включительно
    text: "Due to New Year's Eve, we will not be offering delivery on 31st December, but collection orders will still be available. Wishing everyone a Happy New Year! 🥳",
};
const STORAGE_KEY = `koshi-notice-dismissed-${NOTICE.id}`;
// В корзине то же самое объясняет выбор даты, а плашка закрывала бы кнопку оплаты
const HIDDEN_ON = ["/cart"];

const londonToday = () =>
    new Intl.DateTimeFormat("en-CA", {timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit"}).format(new Date());

export default function SeasonalNotice() {
    const pathname = usePathname();
    // Решаем только в браузере: дата и «уже закрыто» на сервере неизвестны
    const [visible, setVisible] = useState(false);
    const [phone, setPhone] = useState<string | null>(null);

    useEffect(() => {
        if (londonToday() > NOTICE.showUntil) return;
        try {
            if (localStorage.getItem(STORAGE_KEY)) return;
        } catch {
            // Хранилище недоступно (приватный режим) — просто показываем
        }
        setVisible(true);
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact`, {cache: "no-store"})
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => setPhone(data?.[0]?.phone?.trim() || null))
            .catch(() => {});
    }, []);

    const dismiss = () => {
        setVisible(false);
        try {
            localStorage.setItem(STORAGE_KEY, "1");
        } catch {
            // не запомнится — покажется на следующей странице, не страшно
        }
    };

    if (!visible || HIDDEN_ON.includes(pathname)) return null;

    const callClass = "font-semibold text-white underline underline-offset-2 hover:text-white/80";
    return (
        <div role="region" aria-label="Announcement"
             className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-4 sm:pb-4 pointer-events-none">
            <div className={`${manrope.className} pointer-events-auto mx-auto flex max-w-3xl items-start gap-3 rounded-2xl bg-[#B8485B] p-4 text-sm leading-relaxed text-white shadow-xl shadow-black/20 sm:items-center sm:px-5`}>
                <PartyPopper className="mt-0.5 h-5 w-5 shrink-0 sm:mt-0" aria-hidden="true"/>
                <p className="min-w-0 flex-1">
                    {NOTICE.text}{" "}
                    Any questions?{" "}
                    {phone ? (
                        <a href={`tel:${phone.replace(/\s+/g, "")}`} className={callClass}>Give us a call!</a>
                    ) : (
                        <Link href="/contact" className={callClass}>Give us a call!</Link>
                    )}
                </p>
                <button type="button" onClick={dismiss} aria-label="Close announcement"
                        className="-m-1.5 shrink-0 cursor-pointer rounded-full p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white">
                    <X className="h-5 w-5" aria-hidden="true"/>
                </button>
            </div>
        </div>
    );
}
