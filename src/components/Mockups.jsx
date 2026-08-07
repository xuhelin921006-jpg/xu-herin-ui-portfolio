import { BatteryCharging, Bell, CircleDot, Navigation, Radio, Route, Search, Shield, Signal, Wifi } from 'lucide-react';
import MiniChart from './MiniChart';

const chartFont = '"DIN Alternate", "DIN", "Bahnschrift", "PingFang SC", sans-serif';

const hydrantLineOption = {
  animation: false,
  grid: { top: 14, right: 8, bottom: 12, left: 10 },
  xAxis: {
    type: 'category',
    data: ['00', '04', '08', '12', '16', '20', '24'],
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: 'rgba(220, 235, 238, 0.45)', fontSize: 8, fontFamily: chartFont },
  },
  yAxis: {
    type: 'value',
    show: false,
    min: 0,
    max: 100,
  },
  series: [
    {
      type: 'line',
      smooth: true,
      symbol: 'none',
      data: [18, 32, 28, 48, 42, 66, 54],
      lineStyle: { color: '#24FA4B', width: 2 },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(36, 250, 75, 0.28)' },
            { offset: 1, color: 'rgba(36, 250, 75, 0)' },
          ],
        },
      },
    },
  ],
};

const policeBarOption = {
  animation: false,
  grid: { top: 12, right: 8, bottom: 12, left: 8 },
  xAxis: {
    type: 'category',
    data: ['一', '二', '三', '四', '五', '六', '日'],
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: 'rgba(220, 235, 238, 0.45)', fontSize: 8, fontFamily: chartFont },
  },
  yAxis: { type: 'value', show: false, max: 120 },
  series: [
    {
      type: 'bar',
      barWidth: 7,
      data: [42, 68, 55, 86, 74, 102, 58],
      itemStyle: {
        borderRadius: [3, 3, 0, 0],
        color: {
          type: 'linear',
          x: 0,
          y: 1,
          x2: 0,
          y2: 0,
          colorStops: [
            { offset: 0, color: '#1b2a38' },
            { offset: 1, color: '#5cd7f2' },
          ],
        },
      },
    },
  ],
};

export function ChargingMockup() {
  return (
    <div className="mock mock-phone">
      <div className="mock-phone__status">
        <span>9:41</span>
        <span className="mock-phone__icons">
          <Signal size={11} />
          <Wifi size={11} />
          <BatteryCharging size={13} />
        </span>
      </div>
      <div className="mock-phone__header">
        <strong>甲壳充</strong>
        <span>
          <Search size={13} />
        </span>
      </div>
      <div className="mock-map">
        <div className="mock-map__grid" />
        <span className="mock-map__pin mock-map__pin--active">
          <CircleDot size={13} />
        </span>
        <span className="mock-map__pin">
          <CircleDot size={10} />
        </span>
        <span className="mock-map__pin">
          <CircleDot size={10} />
        </span>
        <div className="mock-map__route" />
        <div className="mock-map__car">
          <Navigation size={13} />
        </div>
      </div>
      <div className="mock-charge-card">
        <div className="mock-charge-card__head">
          <span>附近充电桩</span>
          <b>1.2 km</b>
        </div>
        <strong>快充 · 12 个空闲</strong>
        <div className="mock-charge-card__bar">
          <i style={{ width: '68%' }} />
        </div>
        <div className="mock-charge-card__row">
          <span>预计充电 42 分钟</span>
          <span>约 ¥36.8</span>
        </div>
      </div>
      <div className="mock-phone__bottom">
        <span className="is-active">
          <Route size={15} />
        </span>
        <span>
          <Navigation size={15} />
        </span>
        <span>
          <BatteryCharging size={15} />
        </span>
      </div>
    </div>
  );
}

export function HydrantMockup() {
  return (
    <div className="mock mock-dashboard">
      <div className="mock-dashboard__bar">
        <div>
          <strong>消防栓监测中心</strong>
          <span>Fire Hydrant Command</span>
        </div>
        <div className="mock-dashboard__live">
          <i />
          LIVE
        </div>
      </div>
      <div className="mock-kpis">
        <div>
          <span>设备总数</span>
          <strong>1,284</strong>
          <small>+3.2%</small>
        </div>
        <div>
          <span>在线率</span>
          <strong>98.6%</strong>
          <small>稳定</small>
        </div>
        <div>
          <span>今日告警</span>
          <strong>17</strong>
          <small className="is-warn">需处理 3</small>
        </div>
      </div>
      <div className="mock-dashboard__main">
        <div className="mock-dashboard__map">
          <div className="mock-dashboard__map-grid" />
          <span className="mock-map__pin">
            <CircleDot size={10} />
          </span>
          <span className="mock-map__pin mock-map__pin--warn">
            <Radio size={12} />
          </span>
          <span className="mock-map__pin">
            <CircleDot size={10} />
          </span>
          <div className="mock-dashboard__map-label">徐汇区 · 龙华路</div>
        </div>
        <div className="mock-dashboard__chart">
          <div>
            <span>告警趋势</span>
            <small>近 24h</small>
          </div>
          <MiniChart option={hydrantLineOption} />
        </div>
      </div>
    </div>
  );
}

export function PoliceMockup() {
  return (
    <div className="mock mock-admin">
      <aside className="mock-admin__side">
        <span className="mock-admin__logo">
          <Shield size={15} />
        </span>
        <span className="is-active">
          <LayoutIcon />
        </span>
        <span>
          <Bell size={14} />
        </span>
        <span>
          <UsersIcon />
        </span>
      </aside>
      <div className="mock-admin__body">
        <div className="mock-admin__header">
          <div>
            <strong>警员能量水晶</strong>
            <span>状态监测与数据统计</span>
          </div>
          <div className="mock-admin__status">
            <i />
            正常
          </div>
        </div>
        <div className="mock-admin__stats">
          <div>
            <span>在岗警员</span>
            <strong>186</strong>
          </div>
          <div>
            <span>能量均值</span>
            <strong>82.4</strong>
          </div>
          <div>
            <span>待关注</span>
            <strong className="is-warn">6</strong>
          </div>
        </div>
        <div className="mock-admin__content">
          <div className="mock-admin__chart">
            <span>本周能量趋势</span>
            <MiniChart option={policeBarOption} />
          </div>
          <div className="mock-admin__table">
            <div className="mock-table__row mock-table__head">
              <span>警员</span>
              <span>状态</span>
              <span>能量</span>
            </div>
            {[
              ['张伟', '正常', '92'],
              ['李娜', '关注', '68'],
              ['王强', '正常', '87'],
              ['陈静', '正常', '90'],
            ].map((row) => (
              <div className="mock-table__row" key={row[0]}>
                <span>{row[0]}</span>
                <span className={row[1] === '关注' ? 'is-warn' : ''}>
                  <i />
                  {row[1]}
                </span>
                <span>{row[2]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LayoutIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 20c.7-3.4 2.7-5.2 5.5-5.2s4.8 1.8 5.5 5.2" />
      <path d="M16 5.2a3 3 0 0 1 0 5.7" />
      <path d="M17.5 14.7c1.8.8 2.8 2.4 3.2 5.3" />
    </svg>
  );
}
