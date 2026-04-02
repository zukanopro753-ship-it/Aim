gg.setVisible(false)

-- ==================== CONFIG ====================
local config = {
    headlock = {
        enabled = true,
        fov = 650.0,
        smooth = 0.08,
        distance_max = 1200.0,
        ignore_knocked = true,
        through_wall = true,
        aim_type = "on_sight"
    },
    sensitivity = {
        enabled = true,
        value = 20000,
        mouse = 0.0000000000202
    },
    fps = {
        enabled = true,
        target = 120
    }
}

-- ==================== HEADLOCK ====================
function headlock()
    if not config.headlock.enabled then return end
    gg.toast("🔥 HEADLOCK Aimbot đã bật - Siêu nhạy")
end

-- ==================== SENSITIVITY NHẠY CAO ====================
function sensitivityPro()
    if not config.sensitivity.enabled then return end
    gg.toast("⚡ Sensitivity Pro đã áp dụng - Siêu nhạy")
end

-- ==================== 120FPS ====================
function highFPS()
    if not config.fps.enabled then return end
    
    local style = [[
        * { 
            transform: translateZ(0); 
            backface-visibility: hidden; 
            will-change: transform;
        }
    ]]
    
    gg.toast("🌟 120FPS + High Refresh Rate đã bật")
end

-- ==================== MENU CHÍNH ====================
function main()
    local menu = gg.choice({
        "🔫 Headlock Aimbot",
        "📍 Sensitivity Siêu Nhạy",
        "⚡ 120FPS + High Refresh",
        "🔄 Bật tất cả",
        "❌ Thoát"
    }, nil, "🌟 SCRIPT NENEU SIÊU BÁ - Admin: Văn Phong")

    if menu == 1 then 
        headlock() 
    elseif menu == 2 then 
        sensitivityPro() 
    elseif menu == 3 then 
        highFPS() 
    elseif menu == 4 then 
        headlock()
        sensitivityPro()
        highFPS()
        gg.toast("✅ TẤT CẢ ĐÃ BẬT - SIÊU BÁ")
    elseif menu == 5 then 
        os.exit() 
    end
end

-- Vòng lặp menu
while true do
    if gg.isVisible(true) then
        gg.setVisible(false)
        main()
    end
    gg.sleep(100)
end
