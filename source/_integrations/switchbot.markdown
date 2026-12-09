---
description: 有关如何设置 SwitchBot 设备的说明。
ha_release: 0.78
ha_domain: switchbot
works_with:
  - bluetooth
---

**SwitchBot Bluetooth** {% term integration %}（集成）允许您控制 SwitchBot [设备](https://www.switch-bot.com/)，例如传感器、锁、窗帘、灯具、插头、扫地机器人和集线器。

## 您可以用这个集成做什么

SwitchBot 集成让您可以做很多事情，例如开关设备、更改设备模式、在 Home Assistant 仪表盘中监控传感器数据和能耗，以及手动或通过自动化控制设备配置。

## 前提条件

要使用此集成，需要在运行 Home Assistant 的设备上设置好可用的 [Bluetooth](/home-assistant/integrations/bluetooth)。此集成不需要 [SwitchBot Hub](https://switch-bot.com/pages/switchbot-hub-mini)。

如果您有多个相同类型的设备，则需要获取设备的 BTLE MAC 地址以区分它们。您可以通过以下步骤找到设备的地址：

1. 打开 SwitchBot 应用。
2. 打开设备设置。
3. 点击“设备信息”（Device Info）。
4. 记下设备的 BTLE MAC 地址。

在 SwitchBot 应用中配置的设备名称不会传输到 Home Assistant。

某些 SwitchBot 设备在被 Home Assistant 控制之前需要先在应用中进行配置，例如校准窗帘的开/合限位，或将两个窗帘配对以同步移动。

### 添加模式

在通过 Bluetooth 添加 SwitchBot 设备之前，请在 Bluetooth 集成配置中确认您的 Bluetooth 适配器设置为**主动（Active）**还是**被动（Passive）**模式。

- 要打开 Bluetooth 集成设置，请前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择**集成**，然后找到并打开 **Bluetooth** 集成以查看适配器模式。

- 主动模式
  - 设备通常会自动被发现。
  - 如果设备未被自动发现：
    - 对于带有物理按钮的设备，长按按钮进入配对模式。
    - 对于没有按钮的设备，将设备断电重启以触发配对模式。
    - 如果仍然无法发现设备，请尝试从您的 SwitchBot 账户同步设备，方法是选择 **SwitchBot** 集成并登录。

- 被动模式
  - 设备无法通过本地 Bluetooth 扫描发现，必须通过您的 SwitchBot 账户同步。
  - 要从您的账户同步设备，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，打开**集成**，选择 **SwitchBot**，选择该集成以打开登录窗口，然后登录。如果本地 Bluetooth 扫描检测到已链接到您的 SwitchBot 账户且在信号范围内的设备，您可以在登录后添加它们。

登录时，请选择**使用 SwitchBot OAuth 登录（推荐）**。Home Assistant 会打开 SwitchBot 授权页面。在您授权访问后，Home Assistant 会下载设备信息以帮助发现受支持的 Bluetooth 设备。OAuth 令牌仅在设置过程中使用，不会被保存。

如果您仍然无法添加设备，请确保设备已通电、在 Bluetooth 信号范围内，且未连接到其他应用。如有必要，请按照制造商的重置说明操作，或咨询 SwitchBot 支持。

### 添加加密的 SwitchBot 设备

某些类型的 SwitchBot 设备为了提高安全性而进行了加密。未来将会有更多类型和型号作为加密设备加入。

加密的 SwitchBot 设备可以通过三种不同方式在 Home Assistant 中设置。您可以通过 SwitchBot OAuth 授权 Home Assistant，输入您的 SwitchBot 用户名和密码，或手动输入密钥 ID 和加密密钥。

#### SwitchBot OAuth（推荐）

选择**使用 SwitchBot OAuth 登录（推荐）**以打开 SwitchBot 授权页面。在您授权访问后，Home Assistant 会导入设备的加密密钥。OAuth 令牌仅在设置过程中使用，不会被保存。

#### SwitchBot 用户名和密码

使用此选项，您可以提供您的 SwitchBot 账户登录凭据，Home Assistant 会从您的账户导入相应的加密密钥。您的用户名和密码仅在设置过程中使用，不会被保存。

{% configuration_basic %}
Username:
  description: SwitchBot 账户用户名
Password:
  description: SwitchBot 账户密码
{% endconfiguration_basic %}

{% important %}
使用用户名和密码登录不支持单点登录账户，例如**使用 Google 登录**。对于这些账户，请使用 SwitchBot OAuth。
{% endimportant %}

#### 手动输入锁的加密密钥

此选项适用于那些宁愿自己获取加密密钥，和/或想确切了解其账户凭据在何处以及如何被使用的用户。

{% configuration_basic %}
Key ID:
  description: 锁的加密密钥 ID
Encryption key:
  description: 锁的加密密钥
{% endconfiguration_basic %}

有关如何获取加密密钥的说明，请参阅 [PySwitchbot](https://github.com/Danielhiversen/pySwitchbot#obtaining-locks-encryption-key) 项目中的 README。

{% include integrations/config_flow.md %}

## 支持 Home Assistant 认证设备

SwitchBot 致力于确保其产品保持最新状态并可在 Home Assistant 中直接使用。以下设备已通过 Bluetooth 认证。要查看 SwitchBot Matter 认证设备列表，请访问 [SwitchBot Matter](/home-assistant/integrations/switchbot_matter/) 页面。

{% include integrations/device_list.html brand="SwitchBot" protocol="Bluetooth" %}

## 其他受支持的设备

除认证设备外，以下设备也受支持：

### 插头和开关

- [Bot (WoHand)](https://switch-bot.com/pages/switchbot-bot)
- [Plug Mini (WoPlug)](https://www.switch-bot.com/products/switchbot-plug-mini)
- [Plug Mini（支持 HomeKit）](https://www.switch-bot.com/products/switchbot-plug-mini-homekit-enabled)
- [Relay Switch 1](https://www.switch-bot.com/products/switchbot-relay-switch-1)
- [Relay Switch 1PM](https://www.switch-bot.com/products/switchbot-relay-switch-1pm)
- [Plug Mini EU](https://www.switch-bot.com/products/switchbot-plug-mini-eu)
- Plug Mini IT (W1197)
- [Relay Switch 2PM](https://www.switch-bot.com/products/switchbot-relay-switch-2pm)

### 窗帘

- [Curtain (WoCurtain)](https://switch-bot.com/pages/switchbot-curtain)（版本 1 和 2）
- [Blind Tilt (WoBlindTilt)](https://switch-bot.com/pages/switchbot-blind-tilt)
- [车库门开启器](https://www.switch-bot.com/products/switchbot-garage-door-opener)

### 灯具

- [Color Bulb (WoBulb)](https://switch-bot.com/pages/switchbot-color-bulb)
- [Light Strip (WoStrip)](https://www.switchbot.jp/products/switchbot-strip-light)
- [智能吸顶灯 (WoCeiling)](https://www.switchbot.jp/products/switchbot-ceiling-light)
- [Strip Light 3](https://www.switch-bot.com/products/switchbot-led-strip-light-3)
- [落地灯](https://www.switch-bot.com/products/switchbot-floor-lamp)
- [RGBICWW 灯带](https://www.switch-bot.com/products/switchbot-rgbicww-strip-light)
- [RGBICWW 落地灯](https://www.switch-bot.com/products/switchbot-rgbicww-floor-lamp)
- RGBIC 霓虹灯带
- RGBIC 霓虹线状灯带
- RGBICWW 灯条
- [永久户外灯](https://www.switch-bot.com/products/switchbot-permanent-outdoor-light)
- [香薰加热灯](https://www.switch-bot.com/products/switchbot-candle-warmer-lamp)

### 锁

- [Lock (WoLock)](https://switch-bot.com/pages/switchbot-lock)
- [Lock Lite (WoLockLite)](https://www.switchbot.jp/products/switchbot-lock-lite)
- Lock Vision
- Lock Vision Pro
- Lock Pro Wifi

### 加湿器

- [加湿器 (WoHumi)](https://www.switchbot.jp/products/switchbot-smart-humidifier)
- [蒸发式加湿器](https://www.switch-bot.com/products/switchbot-evaporative-humidifier-auto-refill)

### 传感器

- [Meter Plus (WoSensorTH)](https://switch-bot.com/pages/switchbot-meter-plus)
- [人体存在传感器 (WoPresence)](https://switch-bot.com/pages/switchbot-motion-sensor)
- [遥控器 (WoRemote)](https://www.switch-bot.com/products/switchbot-remote)（目前仅支持电池电量监控）
- [气候面板](https://www.switch-bot.com/products/switchbot-home-climate-panel)（目前仅支持获取传感器数据，尚不支持设备控制）
- [人体存在传感器](https://www.switch-bot.com/products/switchbot-presence-sensor)
- [气象站](https://www.switch-bot.com/products/switchbot-outdoor-weather-station)（目前仅支持获取传感器数据）

### 集线器

- [Hub 2 (WoHub2)](https://switch-bot.com/pages/switchbot-hub-2)（目前仅支持获取传感器数据，尚不支持设备控制）
- [Hub Mini Matter Enabled](https://www.switch-bot.com/products/switchbot-hub-mini-matter-enabled)（目前仅支持获取传感器数据，尚不支持设备控制）
- [Hub 3 (WoHub3)](https://www.switch-bot.com/products/switchbot-hub-3)（目前仅支持获取传感器数据，尚不支持设备控制）
- Hub 4 (W1213)，仅支持传感器数据


### 风扇

- [循环风扇](https://www.switch-bot.com/products/switchbot-battery-circulator-fan)
- [循环风扇 Pro](https://www.switch-bot.com/products/switchbot-battery-circulator-fan-2-pro)
- 落地扇 (FAN2)

### 扫地机器人
- [K10+](https://www.switch-bot.com/products/switchbot-mini-robot-vacuum-k10)
- [K10+ Pro](https://www.switch-bot.com/products/switchbot-mini-robot-vacuum-k10-pro)
- [K10+ Pro Combo](https://www.switch-bot.com/products/switchbot-k10-pro-combo)
- [K11+](https://www.switch-bot.com/products/switchbot-robot-vacuum-k11)
- [K20](https://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner-k20-pro)
- [S10](https://www.switch-bot.com/products/switchbot-floor-cleaning-robot-s10)
- [S20](https://www.switch-bot.com/products/switchbot-floor-cleaning-robot-s20)

### 温控

- [智能暖气恒温阀](https://www.switch-bot.com/products/switchbot-smart-radiator-thermostat)

### 按钮

- [艺术相框](https://www.switch-bot.com/products/switchbot-ai-art-frame)

### Keypad Vision 系列

- [Keypad Vision](https://www.switch-bot.com/products/switchbot-keypad-vision)
- [Keypad Vision Pro](https://www.switch-bot.com/products/switchbot-keypad-vision-pro)

## 支持的功能

### 通用

#### 选项
- `Retry count`：向 SwitchBot 设备发送命令的重试次数。

#### 属性
- `last_run_success`：如果发送到 SwitchBot 的最后一个操作成功，则返回 `true`。当 Bluetooth 连接不稳定时，此属性对于错误捕获很有用。如果为 `false`，请查看 [Home Assistant 日志](/home-assistant/integrations/logger/#viewing-logs)以获取具体的错误信息。

### 插头和开关

会为 Bot、Plug Mini 和 Relay Switch 添加开关实体。

#### Bot

密码保护：您可以在 SwitchBot 应用中设置设备密码，以防止附近的人控制您的设备。设置密码后，您需要输入正确的密码才能将其添加到集成中。

功能：

- 开启或关闭
- 按压
- 获取电池电量

属性：
- `Switch mode`：指定设备的模式。如果为 `true`，则设备处于拨动开关的拉/收模式，否则设备处于瞬时开关模式。

#### Plug Mini

功能：

- 开启或关闭
- 获取功耗读数

#### Plug Mini EU 和 IT

这是一个加密设备。

功能：

- 开启或关闭
- 获取功率
- 获取电压
- 获取电流
- 获取用电量

#### Relay Switch 1

这是一个加密设备。

功能：

- 开启或关闭

#### Relay Switch 1PM

这是一个加密设备。

功能：

- 开启或关闭
- 获取功率
- 获取电压
- 获取电流
- 获取用电量

#### Relay Switch 2PM

这是一个加密设备，它有两个开关通道，您可以独立设置它们。

功能：

- 开启或关闭
- 获取功率
- 获取电压
- 获取电流
- 获取用电量

### 窗帘

会为 Curtain、Curtain 3、Blind Tilt、Roller Shade 和车库门开启器添加卷帘实体。

#### Curtain

功能：

- 打开/关闭/暂停
- 设置位置
- 获取位置
- 获取光照强度
- 获取电池电量
- 获取校准状态

#### Curtain 3

功能：

- 打开/关闭/暂停
- 设置位置
- 获取位置
- 获取光照强度
- 获取电池电量
- 获取校准状态
- 设置窗帘移动速度

窗帘移动速度通过设备选项进行配置。窗帘移动速度主要为 Curtain 3 型号设计。较旧的 Curtain 型号可能会忽略此设置。

1. 要设置**窗帘移动速度**，请前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 找到 SwitchBot 集成，并选择您要配置的窗帘设备。
3. 为该设备选择**配置**。
4. 在**选项**对话框中，将**窗帘移动速度**设置为 0-255 之间的数字。默认值为 255。

#### Blind Tilt

功能：

- 向上关闭/向下关闭/暂停
- 设置位置
- 获取位置
- 获取光照强度
- 获取电池电量
- 获取校准状态

百叶窗倾斜以卷帘实体的形式呈现，仅可控制倾斜位置：

| 倾斜位置 | 百叶窗状态 |
| ------------- | ----------- |
| 100%          | 向上关闭   |
| 50%           | 完全打开  |
| 0%            | 向下关闭 |

关闭按钮会将百叶窗关闭到最近的关闭位置（0% 或 100%），如果百叶窗完全打开，则默认向下关闭。由于 Home Assistant 认为 100% 是打开状态，默认卡片会在倾斜位置为 100% 时禁用打开按钮，但该动作仍然有效，会将百叶窗打开到 50%。

##### 简单卷帘模板实体

某些集成可能会将您的 SwitchBot Blind Tilt 暴露给其他期望 100% 为打开、0% 为完全关闭的动作。使用[卷帘模板](/home-assistant/integrations/template/#cover)，可以创建一个代理实体，它在 100% 时为打开、在 0% 时为关闭。此模板实体仅限于向一个方向关闭。

在此示例中，请将 `cover.example_blinds` 替换为您的 Blind Tilt 的实体 ID。

```yaml
# Example configuration.yaml entry
template:
  - cover:
      - name: "Example blinds (simple down)"
        device_class: blind
        availability: "{{ has_value('cover.example_blinds') }}"
        open_cover:
          - action: cover.set_cover_tilt_position
            target:
              entity_id: cover.example_blinds
            data:
              tilt_position: 50
        close_cover:
          - action: cover.set_cover_tilt_position
            target:
              entity_id: cover.example_blinds
            data:
              tilt_position: 0
        # 0% and 100% tilt are both closed, 50% tilt is fully open
        position: >
          {% set tilt = state_attr('cover.example_blinds',
                                   'current_tilt_position') | int(0) %}
          {{ 100 - (tilt - 50) | abs * 2 }}
        set_cover_position:
          - action: cover.set_cover_tilt_position
            target:
              entity_id: cover.example_blinds
            data:
              tilt_position: "{{ position / 2 }}"
```

`position` 模板将两个关闭的倾斜位置都显示为关闭，因此模板卷帘保持在 0% 到 100% 之间。`set_cover_position` 中的 `position` 变量仅在 Home Assistant 设置模板卷帘的位置时才存在。如果您在模板编辑器中测试此模板，它会显示 `position` 未定义的错误。这是正常现象。

#### Roller Shade
Roller Shade 以卷帘实体的形式呈现，仅可控制位置：

| 位置 | Roller Shade 状态 |
| -------- | ------------------ |
| <=20%    | 打开               |
| >20%     | 关闭              |

功能：

- 打开/关闭/暂停
- 设置位置
- 获取位置
- 获取电池电量
- 选择电机速度

Roller Shade 支持两种电机速度，可在每次打开、关闭或移动到某个位置时进行选择：

| 速度         | 描述                                          |
| ------------- | ---------------------------------------------------- |
| `performance` | 以全速移动卷帘。这是默认值。  |
| `quiet`       | 降低电机噪音，但移动速度较慢。 |

要使用默认值以外的速度，请在[打开卷帘](/home-assistant/actions/cover.open_cover/)、[关闭卷帘](/home-assistant/actions/cover.close_cover/)或[设置卷帘位置](/home-assistant/actions/cover.set_cover_position/)动作上设置**速度**选项：

```yaml
action: cover.close_cover
target:
  entity_id: cover.roller_shade
data:
  speed: quiet
```

#### 车库门开启器

功能：

- 打开/关闭

### 传感器
温度计和湿度计设备、运动传感器、门窗传感器、漏水传感器、存在传感器、遥控按钮以及空调面板会添加传感器实体。

#### Meter（仪表）

功能：

- 获取温度
- 获取湿度
- 获取电池电量

#### Meter Plus

功能：

- 获取温度
- 获取湿度
- 获取电池电量

#### Indoor/Outdoor Meter（室内/室外仪表）

功能：

- 获取温度
- 获取湿度
- 获取电池电量

#### Meter Pro

功能：

- 获取温度
- 获取湿度
- 获取电池电量

#### Meter Pro CO2 Monitor

功能：

- 获取温度
- 获取湿度
- 获取二氧化碳
- 获取电池电量
- 设置显示时间格式（12小时制/24小时制）
- 设置显示时间偏移
- 将设备日期和时间与 Home Assistant 同步

{% details "Setting display time offset" %} 

**显示时间偏移**实体会改变设备显示屏上显示的时间，而不会更改设备的内部计时。偏移量可以为负值，并且是独立应用的：例如，按下**同步日期和时间**按钮会将内部时钟更新为与 Home Assistant 一致，但不会更改或重置您的自定义偏移量。这使您可以在仍使用自动化来防止硬件时间漂移的同时，保持特定的时间偏移。

{% enddetails %}

{% details "Syncing the device date and time with Home Assistant automatically" %} 

该集成会在设备详情页面添加一个**同步日期和时间**按钮。您可以设置自己的自动化，定期触发该按钮。这有助于缓解设备上的时间漂移。以下是一个 `configuration.yaml` 的简单示例：

```yaml
automation:
  - alias: "Daily SwitchBot CO2 Time Sync"
    description: "Sync date and time sync for the Meter Pro CO2 every night."
    trigger:
    triggers:
      - trigger: time
        # Ensures the time is in sync after a DST (summer/winter) time change.
        at: "03:00:00"
    actions:
      - action: button.press
        target:
          # Replace with your actual entity ID
          entity_id: button.<your_device_name>_sync_date_and_time
```
{% enddetails %}

#### Contact Sensor（门窗传感器）

功能：

- 打开或关闭状态
- 运动检测状态
- 获取电池电量

#### Motion Sensor（运动传感器）

功能：

- 运动检测状态
- 获取电池电量

#### Presence Sensor（存在传感器）

注意：设备电池数据存储在服务数据中，而非广播中。只有在蓝牙处于活动模式时才能获取此数据。

功能

- 获取光照强度
- 获取电池
- 获取占用状态

#### Water Leak Detector（漏水检测器）

这是一款加密设备。

功能：

- 漏水或干燥状态
- 获取电池电量

#### Remote（遥控器）

功能：
- 获取电池电量

#### Climate Panel（空调面板）

这是一款加密设备。

功能：

- 获取温度
- 获取湿度
- 获取电池
- 运动检测状态
- 光照检测状态
- 开启按钮按下事件
- 关闭按钮按下事件

#### Keypad Vision (Pro)

这是一款加密设备。如需测试，您可以在开发工具中单独执行该设备支持的动作。

注意：用户需要先将设备与锁绑定，门铃事件才能被触发。

功能：
- 获取电池
- 获取防拆报警
- 获取门铃事件

该设备支持[添加密码](/home-assistant/actions/switchbot.add_password/)动作。

### 灯光

Color Bulb、LED Strip Light 和 Ceiling Light 会添加灯光实体。

#### Ceiling Light（吸顶灯）

功能：

- 打开或关闭
- 调节亮度
- 调节色温

#### Color Bulb（彩色灯泡）

功能：
- 打开或关闭
- 调节亮度
- 调节色温
- 调节颜色
- 设置效果

#### LED Strip Light（LED 灯带）

功能：

- 打开或关闭
- 调节亮度
- 调节颜色
- 设置效果

#### Strip Light 3

这是一款加密设备。

功能：

- 打开或关闭
- 调节亮度
- 调节色温
- 调节颜色
- 设置效果

#### Floor Lamp（落地灯）

这是一款加密设备。

功能：

- 打开或关闭
- 调节亮度
- 调节色温
- 调节颜色
- 设置效果

#### RGBICWW Strip Light

这是一款加密设备。

功能：

- 打开或关闭
- 调节亮度
- 调节色温
- 调节颜色
- 设置效果

#### RGBICWW Floor Lamp

这是一款加密设备。

功能：

- 打开或关闭
- 调节亮度
- 调节色温
- 调节颜色
- 设置效果

#### RGBIC Neon Rope Light 和 RGBIC Neon Wire Rope Light

这些是加密设备。要设置它们，请按照[添加加密的 SwitchBot 设备](#adding-encrypted-switchbot-devices)操作。

功能：

- 打开或关闭
- 调节亮度
- 调节颜色
- 设置效果

#### RGBICWW Light Bars

这是一款加密设备。

功能：

- 打开或关闭
- 调节亮度
- 调节色温
- 调节颜色
- 设置效果

#### Permanent Outdoor Light（永久户外灯）

这是一款加密设备。

功能：

- 打开或关闭
- 调节亮度
- 调节色温
- 调节颜色
- 设置效果

#### Candle Warmer Lamp（香薰蜡烛加热灯）

这是一款加密设备。

功能：

- 打开或关闭
- 调节亮度

### 锁

注意：该集成目前仅使用主锁状态；在双锁模式下，并非所有功能都能正常工作。

#### Lock（锁）

这是一款加密设备。

功能：

- 上锁或解锁
- 打开或关闭状态
- 自动上锁暂停状态
- 校准状态
- 获取电池电量

选项：

1. 要启用夜间闩锁操作模式，请前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在**集成条目**下，找到该锁并选择**配置**。
3. 在**选项**对话框中，配置夜间闩锁操作模式。

#### Lock Pro (Wifi)

这是一款加密设备。

功能：

- 上锁或解锁
- 打开或关闭状态
- 自动上锁暂停状态
- 校准状态
- 获取电池电量

选项：

1. 要启用夜间闩锁操作模式，请前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在**集成条目**下，找到该锁并选择**配置**。
3. 在**选项**对话框中，配置夜间闩锁操作模式。



#### Lock Ultra

这是一款加密设备。半锁功能仅在欧盟（EU）型号上受支持。要使用它，您需要启用夜间闩锁操作模式。请参阅下方的选项部分。

功能：

- 上锁或解锁
- 打开或关闭状态
- 自动上锁暂停状态
- 校准状态
- 获取电池电量
- 半锁

选项：

1. 要启用夜间闩锁操作模式，请前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在**集成条目**下，找到该锁并选择**配置**。
3. 在**选项**对话框中，配置夜间闩锁操作模式。

#### Lock Lite

这是一款加密设备。

功能：

- 上锁或解锁
- 校准状态
- 获取电池电量

#### Lock Vision

这是一款加密设备。

功能：

- 上锁或解锁
- 校准状态
- 获取电池电量

选项：

1. 要启用夜间闩锁操作模式，请前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在**集成条目**下，找到该锁并选择**配置**。
3. 在**选项**对话框中，配置夜间闩锁操作模式。

#### Lock Vision Pro

这是一款加密设备。

功能：

- 上锁或解锁
- 打开或关闭状态
- 自动上锁暂停状态
- 校准状态
- 获取电池电量

选项：

1. 要启用夜间闩锁操作模式，请前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在**集成条目**下，找到该锁并选择**配置**。
3. 在**选项**对话框中，配置夜间闩锁操作模式。

### 集线器（Hub）

部分集线器可以作为网桥使用，同时通过蓝牙连接获取传感器数据。Hub 2 通过传感器线缆显示温度和湿度。Hub Mini Matter Enabled 虽然没有数字显示屏，也可以从传感器线缆读取数据。

#### Hub 2

功能：

- 获取温度
- 获取湿度
- 获取光照强度

#### Hub Mini Matter Enabled

功能：

- 获取温度
- 获取湿度

#### Hub3

功能：

- 获取温度
- 获取湿度
- 获取光照强度
- 运动检测状态

#### Hub4

功能：

- 获取温度
- 获取湿度
- 获取光照强度（1 到 20 的等级，而非以勒克斯为单位的数值）
- 运动检测状态

### 风扇

Battery Circulator Fan/Circulator Fan、Circulator Fan Pro 和 Standing Fan 会添加风扇实体。

#### Battery Circulator Fan/Circulator Fan

功能：
- 打开
- 关闭
- 设置速度
- 设置模式
- 左右摆动
- 获取电池电量（仅限 Battery Circulator Fan）

#### Circulator Fan Pro

这是一款加密设备。要设置它，请按照[添加加密的 SwitchBot 设备](#adding-encrypted-switchbot-devices)操作。

Circulator Fan Pro 将风扇与内置夜灯结合在一起。它会添加以下实体：

- 一个风扇，支持打开或关闭、设置速度、设置模式（包括飓风模式）以及摆动。
- 一个用于两档（高和低）夜灯的灯光。
- 一个用于垂直摆动的开关。
- 一个用于电池电量的传感器。

#### Standing Fan（落地扇）

功能：

- 打开或关闭
- 设置速度
- 设置模式（Normal、Natural、Sleep、Baby 或 Custom Natural）
- 控制水平和垂直摆动
- 设置水平和垂直摆动角度（30°、60° 或 90°）
- 设置夜灯亮度（关闭、1 级或 2 级）
- 查看电池电量

### 空气净化器

Air Purifier 和 Air Purifier Table 会添加风扇实体。

**滤芯使用时长**诊断传感器显示设备报告的滤芯已使用的小时数。

更换滤芯后，使用设备页面上**配置**下的**重置滤芯使用时长**按钮来重置设备计数器。设备确认重置后，传感器将报告为零。

空气净化器目前支持三个风速等级，您可以通过设置模式来调整。

注意：空气净化器有美版（US）和日版（JP）两种型号。当光线传感器被激活时，打开或关闭灯光会使其停用。

#### Air Purifier（空气净化器）

这是一款加密设备。

功能：

- 打开/关闭设备
- 打开/关闭 LED
- 打开/关闭童锁
- 打开/关闭光线传感器
- 设置风扇模式
- 设置风扇速度
- 设置 LED RGB
- 设置 LED 亮度
- 获取空气质量等级
- 获取滤芯使用小时数
- 更换滤芯后重置滤芯使用时长
- 获取 PM2.5 数值（仅限美版）。空气中细颗粒物（PM2.5）的浓度，以 µg/m³ 为单位。

#### Air Purifier Table

这是一款加密设备。

功能：

- 打开/关闭设备
- 打开/关闭 LED
- 打开/关闭童锁
- 打开/关闭无线充电
- 打开/关闭光线传感器
- 设置风扇模式
- 设置风扇速度
- 设置 LED RGB
- 设置 LED 亮度
- 获取空气质量等级
- 获取滤芯使用小时数
- 更换滤芯后重置滤芯使用时长
- 获取 PM2.5 数值（仅限美版）。空气中细颗粒物（PM2.5）的浓度，以 µg/m³ 为单位。

### 吸尘器

K10+、K10+ Pro、K10+ Pro Combo、K20、S10、K11+、S20 会添加吸尘器实体。

功能：
- 获取状态，包括 `cleaning`、`docked`、`idle`、`paused`、`returning` 和 `error`；详情请参阅已知限制
- 启动
- 返回基站
- 获取电池

### 加湿器

Humidifier 和 Evaporative Humidifier 会添加加湿器实体。

#### Humidifier（加湿器）

功能：

- 打开
- 关闭
- 设置模式
- 设置湿度

#### Evaporative Humidifier（蒸发式加湿器）

这是一款加密设备。
注意：除非绑定温湿度传感器，否则并非所有模式都可用。

功能：

- 打开
- 关闭
- 设置模式
- 设置湿度

### 空调

智能暖气恒温器会添加 climate 实体。

这是一款加密设备。

功能：

- 打开
- 关闭
- 设置模式
- 设置目标温度

### 按钮

art frame 会添加 button 实体。

这是一款加密设备。

注意：用户需要先在应用中预设图片。

功能：
- 下一张图片
- 上一张图片
- 随机图片

{% include integrations/actions.md %}

## 数据更新

SwitchBot 设备使用[本地推送](/home-assistant/blog/2016/02/12/classifying-the-internet-of-things/#classifiers)策略来保持实时状态更新。当设备检测到状态变化时，它们会主动将更新推送到 Home Assistant 以实现即时同步。对于用户通过 Home Assistant 发起的操作（例如打开/关闭设备），该集成会额外执行一次主动状态获取，以确保新状态得到即时确认。
该集成在本地连接设备，无需经由 SwitchBot 云端。

## 已知限制

### 连接时间较慢

将设备移近一些，或者更换为速度更快的蓝牙适配器。更多信息请参阅[改善连接时间](/home-assistant/connectivity/bluetooth/#improving-connection-times)。

### 设备名称未同步

在 SwitchBot 应用中配置的设备名称不会传输到 Home Assistant。

### 电池电量

由于固件限制，**Lock** 和 **Lock Lite** 等早期型号以粗略的范围而非精确值报告电池电量：

- < 10 %  → 10  
- 10 % – 20 % → 20  
- 20 % – 60 % → 60  
- ≥ 60 % → 100

精确定义请参阅 [OpenAPI 文档](https://github.com/OpenWonderLabs/SwitchBotAPI)的最新版本。

### 锁状态

该集成目前仅使用主锁状态；在双锁模式下，并非所有功能都能正常工作。

### 吸尘器状态

对于扫地机器人 K10+ 和 K10+ Pro，由于固件实现的原因，它仅返回 `cleaning` 和 `docked` 这两种状态。

## 故障排除

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，SwitchBot 集成将自动发现设备。

{% details "Config flow could not be loaded" %}
可能是自定义集成冲突，使用了不同版本的 PySwitchbot；请尝试卸载该自定义集成。
{% enddetails %}

{% details "No unconfigured devices found" %}
请确保您的设备已通电并在有效范围内。
{% enddetails %}

## 示例

### 自动化创意

您可以使用传感器作为触发器，使用开关、窗帘和灯光作为动作，创建各种自动化。

- 当检测到运动时，打开或关闭灯光和开关。
- 当温度或湿度过低时，打开或关闭 Bot 来控制风扇、空调遥控器或循环扇。
- 当温度过高时，关闭窗帘。
- 当功耗过高时，关闭继电器开关。
- 当二氧化碳过高时，通过 Bot 或继电器开关改变 LED 灯带或 Color Bulb 的颜色，或打开循环扇。

## 移除集成
该集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
