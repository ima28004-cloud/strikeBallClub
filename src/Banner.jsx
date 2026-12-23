import { useEffect, useRef } from "react";

export function Banner({ analyticsAvailable, accepted, settings, onAccept, onRevoke, onClose }) {
  const action = useRef(null);

  useEffect(() => {
    if (settings) action.current?.focus({ preventScroll: true });
  }, [settings]);

  return (
    <aside className="cookie-banner dark" aria-labelledby="cookie-title">
      <div>
        <h2 id="cookie-title">Файлы cookie</h2>
        <p>
          {analyticsAvailable && accepted
            ? "Вы разрешили Яндекс Метрике собирать статистику посещений с помощью cookie."
            : `Мы используем файлы cookie для аналитики и улучшения работы сервиса.
              нажимая „Принять” , вы даете согласие на это. Подробнее - в Политике
              конфиденциальности`
          }
        </p>
        {analyticsAvailable && !accepted && (
          <p>Кнопка «Принять» также даёт согласие на обработку данных о посещении сайта с помощью Яндекс Метрики.</p>
        )}
        <a href="./privacy.html">Cookie и персональные данные</a>
        {analyticsAvailable && !accepted && (
          <> · <a href="./privacy.html#analytics-consent">Текст согласия на аналитику</a></>
        )}
      </div>
      <div className="cookie-actions">
        {analyticsAvailable && accepted ? (
          <button ref={action} className="action outline" type="button" onClick={onRevoke}>
            Отозвать согласие
          </button>
        ) : (
          <button ref={action} className="action primary" type="button" onClick={onAccept}>
            Принять
          </button>
        )}
        {settings && (
          <button className="cookie-close" type="button" onClick={onClose}>
            Закрыть настройки
          </button>
        )}
      </div>
    </aside>
  );
}
