import React, { useState, useEffect } from 'react';
import './Main.css';

// Типизация компонента через React.FC (Functional Component)
export const MainPage: React.FC = () => {
  // Бонусное задание (3 балла): типизируем useState как string
  const [currentDate, setCurrentDate] = useState<string>('');

  useEffect(() => {
    // JavaScript логика для получения и форматирования текущей даты
    const date = new Date();
    const formattedDate = date.toLocaleDateString('ru-RU', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    setCurrentDate(formattedDate);
  }, []);

  return (
    <div className="main-page">
      <header className="header">
        <div className="header-container">
          <div className="logo">
            <div className="logo-icon"></div>
            <div className="logo-text">
              <span className="logo-title">CYBER SPORTS</span>
              <span className="logo-subtitle">PORTAL</span>
            </div>
          </div>
          
          <nav className="navigation">
            <a href="#" className="nav-link active">Новости</a>
            <a href="#" className="nav-link">Турниры</a>
            <a href="#" className="nav-link">Команды</a>
            <a href="#" className="nav-link">Игроки</a>
            <a href="#" className="nav-link">Обсуждения</a>
          </nav>
          
          <div className="header-actions">
            <button className="search-btn" type="button" aria-label="Поиск">🔍</button>
            <button className="login-btn" type="button">Войти</button>
            <button className="register-btn" type="button">Регистрация</button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="content-wrapper">
          <div className="hero-section">
            <div className="live-badge">
              <span className="live-dot"></span>
              <span>LIVE</span>
            </div>
            <p className="tournament-name">GALAXY CUP 2026 FINAL</p>
            
            <h1 className="hero-title">
              <span className="gradient-text">КИБЕРСПОРТ</span>
              <span className="white-text">В ПРЯМОМ</span>
              <span className="gradient-text outlined">ЭФИРЕ</span>
            </h1>
            
            <p className="hero-description">
              Матчи, новости, турниры, команды, игроки и обсуждения — всё, что происходит в киберспорте прямо сейчас.
            </p>
            
            <div className="hero-buttons">
              <button className="btn-primary" type="button">
                <span>▶</span> Смотреть ивенты
              </button>
              <button className="btn-secondary" type="button">
                Открыть новости <span>›</span>
              </button>
            </div>
            
            {/* Вывод даты в семантическом теге time */}
            <time className="current-date" dateTime={new Date().toISOString().split('T')[0]}>
              {currentDate || 'Загрузка даты...'}
            </time>
          </div>

          <aside className="match-widget">
            <div className="widget-header">
              <span>GRAND FINAL</span>
              <span className="separator">•</span>
              <span>NUKE / MAP 3</span>
            </div>
            
            <div className="match-score">
              <div className="team team-left">
                <div className="team-logo falcons">FAL</div>
                <span className="team-name">Falcons</span>
              </div>
              
              <div className="score">
                <span className="score-value">2 : 1</span>
                <span className="score-format">BEST OF 5</span>
              </div>
              
              <div className="team team-right">
                <div className="team-logo wolves">NWL</div>
                <span className="team-name">Neon Wolves</span>
              </div>
            </div>
            
            <div className="match-info">
              <div className="round-info">
                <span>ROUND</span>
                <span>T:11 | CT:9</span>
              </div>
              
              {/* Инлайн стиль убран, ширина задана через CSS класс */}
              <div className="momentum-bar">
                <div className="momentum-fill"></div>
              </div>
              
              <div className="viewers">
                <span>VIEWERS</span>
                <span className="viewers-count">+18 440</span>
              </div>
            </div>
            
            <div className="momentum-stats">
              <span>FAL 62%</span>
              <span>MOMENTUM</span>
              <span>NWL 38%</span>
            </div>
            
            <div className="arena-heatmap">
              <p>ARENA HEAT MAP</p>
              <div className="heatmap-placeholder"></div>
            </div>
            
            <div className="match-timer">
              <div className="live-match-info">
                <span className="live-indicator">●</span>
                <span>LIVE: GALAXY CUP 2026</span>
              </div>
              <div className="timer">
                <span className="time-value">02:14:30</span>
                <span className="time-label">ДО MAP 4</span>
              </div>
            </div>
            
            <div className="match-teams-name">
              <span>Falcons vs Neon Wolves</span>
              <span className="match-phase">Final Push</span>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};