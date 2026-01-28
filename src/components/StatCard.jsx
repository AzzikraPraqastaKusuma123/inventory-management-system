import React from 'react';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }) => {
    const colorMap = {
        indigo: {
            bg: 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)',
            iconBg: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
            iconColor: '#FFFFFF',
            trendColor: '#4F46E5'
        },
        green: {
            bg: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)',
            iconBg: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
            iconColor: '#FFFFFF',
            trendColor: '#059669'
        },
        blue: {
            bg: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
            iconBg: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
            iconColor: '#FFFFFF',
            trendColor: '#2563EB'
        },
        orange: {
            bg: 'linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)',
            iconBg: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
            iconColor: '#FFFFFF',
            trendColor: '#D97706'
        }
    };

    const colors = colorMap[color] || colorMap.indigo;

    const getTrendIcon = () => {
        if (trend === 'up') return '↗';
        if (trend === 'down') return '↘';
        return '→';
    };

    return (
        <div
            className="card hover:shadow-lg transition-all duration-300 relative overflow-hidden group"
            style={{
                background: colors.bg,
                border: 'none',
                padding: '24px'
            }}
        >
            {/* Decorative Circle */}
            <div
                style={{
                    position: 'absolute',
                    top: '-20px',
                    right: '-20px',
                    width: '100px',
                    height: '100px',
                    background: 'rgba(255, 255, 255, 0.3)',
                    borderRadius: '50%',
                    filter: 'blur(30px)',
                    transition: 'all 0.3s'
                }}
                className="group-hover:scale-150"
            ></div>

            <div className="flex items-start justify-between relative z-10">
                <div className="flex-1">
                    <p className="text-sm font-medium mb-2" style={{ color: 'var(--gray-600)' }}>
                        {title}
                    </p>
                    <h3 className="text-3xl font-bold mb-3" style={{ color: 'var(--gray-900)', letterSpacing: '-0.02em' }}>
                        {value}
                    </h3>
                    <div className="flex items-center gap-2">
                        <span
                            className="text-xs font-bold px-2 py-1 rounded-full"
                            style={{
                                background: 'rgba(255, 255, 255, 0.8)',
                                color: colors.trendColor
                            }}
                        >
                            {getTrendIcon()} {trendValue}
                        </span>
                    </div>
                </div>

                <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
                    style={{
                        background: colors.iconBg,
                        color: colors.iconColor
                    }}
                >
                    <Icon size={28} strokeWidth={2.5} />
                </div>
            </div>
        </div>
    );
};

export default StatCard;
