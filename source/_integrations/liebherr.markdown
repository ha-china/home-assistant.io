---
description: 将 Liebherr SmartDevice 家电集成到 Home Assistant 的说明。
ha_release: 2026.3
ha_domain: liebherr
related:
  - url: https://home.liebherr.com/
    title: Liebherr
  - url: https://www.liebherr.com/en-us/refrigerators-freezers/smartdevice-3033395
    title: Liebherr SmartDevice 家电
  - url: https://developer.liebherr.com/apis/smartdevice-homeapi/
    title: Liebherr SmartDevice HomeAPI
---

**Liebherr** {% term integration %} 集成允许您通过基于云的 [SmartDevice HomeAPI](https://developer.liebherr.com/apis/smartdevice-homeapi/) 控制和监控 [Liebherr](https://home.liebherr.com/) SmartDevice 冰箱和冷冻柜。通过此集成，您可以监控温度、调整制冷设置，并创建自动化，在温度超过安全食品储存阈值时向您发出警报。

使用场景：监控食品储存温度、在超过阈值时发送警报、优化能耗，以及在外出时自动调整制冷设置。

## 支持的设备

此集成支持以下家电：

- 具备 Wi-Fi 连接功能的 Liebherr SmartDevice 冰箱和冷冻柜

## 前提条件

在设置此集成之前，您需要从 Liebherr SmartDevice 应用获取 API 密钥：

1. 连接您的家电：下载 [SmartDevice 应用](https://smartdevice.onelink.me/OrY5/8neax8lp)，并将您的 Liebherr 家电连接到家庭 WiFi 网络。按照[设置说明](https://go.liebherr.com/cb2ct1)完成初始配置。

2. 获取您的 API 密钥：
   - 打开 SmartDevice 应用。
   - 前往 **Settings**（设置）。
   - 选择 **Become a beta tester**（成为 Beta 测试员）。
   - 激活 **Beta testing HomeAPI**。
   - 选择 **Generate new key**（生成新密钥）。
   - 复制 API 密钥。API 密钥只能从应用中复制一次。

3. 验证连接：只有通过 SmartDevice 应用连接到互联网的家电才能通过 HomeAPI 访问。仅注册但未主动连接的家电不会出现在 Home Assistant 中。

{% include integrations/config_flow.md %}

当您的家电处于同一网络时，可以自动发现此集成。如果自动发现不起作用，您可以手动添加该集成。

{% configuration_basic %}
API key:
    description: "来自 Liebherr SmartDevice 应用的 API 密钥（**Settings** > **Become a beta tester**）。注意：API 密钥只能从应用中复制一次。"
{% endconfiguration_basic %}

{% details "更改温度单位" %}

Home Assistant 中显示的温度单位由您的 Home Assistant 系统设置控制，而不是由集成或家电设置控制。

要在摄氏度和华氏度之间切换：

1. 前往 {% my general title="**Settings** > **System** > **General**" %}。
2. 在 **Unit system**（单位系统）下，选择以下之一：
   - **Metric**（公制）对应摄氏度（°C）
   - **Imperial**（英制）对应华氏度（°F）
3. 温度实体将自动更新为您选择的单位显示。

Liebherr 家电根据设备本身选择的温度单位运行。Home Assistant 以您在 Home Assistant 设置中配置的单位系统显示温度，并根据需要自动在摄氏度和华氏度之间转换。

{% enddetails %}

## 支持的功能

**Liebherr** 集成为 SmartDevice 家电中的冰箱和冷冻柜区域提供温度监控、设定点控制、门控制（AutoDoor）、展示照明以及特殊功能管理。

### 遮罩（Cover）

此集成为配备 AutoDoor 功能的家电创建遮罩实体。AutoDoor 允许您远程打开和关闭家电门。

- **AutoDoor**：控制自动门。支持打开和关闭门。

对于具有多个制冷区域的家电，每个具有 AutoDoor 的区域都会创建一个单独的遮罩实体：

- **顶部区域 AutoDoor**：控制最上层隔间的自动门。
- **中部区域 AutoDoor**：控制中间隔间的自动门（如存在）。
- **底部区域 AutoDoor**：控制最下层隔间的自动门（如存在）。

### 灯（Light）

此集成创建灯实体，用于控制家电的内部照明。

- **展示灯（Presentation light）**：控制家电内部的展示灯，具有 5 个亮度级别。该灯可以打开、关闭或调暗到任何可用的亮度级别。

### 数字（Number）

此集成创建数字实体，用于控制每个制冷区域的设定点温度。

- **设定点（Setpoint）**：制冷区域的目标温度。调整此值以更改所需温度。

温度范围和单位取决于您家电的功能和设置。

对于具有多个制冷区域的家电（如冰箱冷冻柜组合），每个区域都会创建一个单独的数字实体：

- **顶部区域设定点**：最上层隔间的目标温度
- **中部区域设定点**：中间隔间的目标温度（如存在）
- **底部区域设定点**：最下层隔间的目标温度（如存在）

### 传感器（Sensor）

此集成为家电中的每个制冷区域创建温度传感器。

- **区域温度**：制冷区域内部测得的当前温度。

对于具有多个制冷区域的家电（如冰箱冷冻柜组合），每个区域都会创建一个单独的传感器：

- **顶部区域**：最上层的制冷隔间
- **中部区域**：中间隔间（如存在）
- **底部区域**：最下层的制冷隔间（如存在）

### 选择（Select）

此集成为家电上可用的特殊功能创建选择实体。并非所有选择项都可用，具体取决于您的家电型号及其功能。对于具有多个制冷区域的家电，每个区域都会创建一个单独的选择实体。

- **IceMaker**：控制自动制冰机。选项为 Off（关闭）、On（开启）和 MaxIce（如果家电支持）。MaxIce 可在您需要更多冰块时临时增加产冰量。
- **HydroBreeze**：控制 HydroBreeze 喷雾系统，通过定期喷洒细雾保持水果和蔬菜新鲜。选项为 Off（关闭）、Low（低）、Medium（中）和 High（高）。
- **BioFresh-Plus**：控制 BioFresh-Plus 隔间的温度设置。选项代表两个 BioFresh-Plus 抽屉的温度组合（例如 0|0、0|-2、-2|-2、-2|0），让您可以为不同类型的新鲜食品优化储存条件。

### 开关（Switch）

此集成为家电上可用的特殊运行模式创建开关实体。并非所有开关都可用，具体取决于您的家电型号及其功能。

#### 基于区域的开关

这些开关适用于单个制冷区域。对于具有多个区域的家电，每个区域都会创建一个单独的开关：

- **SuperCool**：将冷藏室温度快速降至 +2°C，持续长达 12 小时。旨在快速冷却大量新存放的食品或饮料，防止内部温度升高，确保食品的最佳保存。
- **SuperFrost**：将冷冻室温度快速降至 -32°C（-26°F），为保留维生素的冷冻创建冷储备。该功能会在冷冻过程完成后自动恢复正常模式，最多 65 小时，有助于节省电力。

#### 设备级开关

这些开关适用于整个家电：

- **PartyMode**：一项 24 小时的便捷设置，通过最大化制冷性能为聚会做准备。它会自动激活 SuperCool 以快速冷却饮料，激活 SuperFrost 以冷冻食品，并在可用时提高产冰量。
- **NightMode**：通过静音所有家电声音、停止制冰机并将内部 LED 照明调暗至柔和的光线，优化厨房的安静环境。

## 自动化

使用 Liebherr 集成可以创建的自动化示例。

### 夜间模式计划

为您的 Liebherr 家电设置计划，在就寝时自动启用夜间模式，并在早晨禁用，以实现更安静的夜间运行。

<!-- markdownlint-disable MD034 -->
{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/liebherr-night-mode-schedule/997705" %}
<!-- markdownlint-enable MD034 -->

{% details "YAML 配置示例" %}

```yaml
alias: "Liebherr Night Mode Schedule"
description: >-
  Automatically enable night mode at bedtime and disable it in the morning for
  quieter overnight operation.
triggers:
  - trigger: time
    at: "22:00:00"
    id: night_mode_on
  - trigger: time
    at: "07:00:00"
    id: night_mode_off
actions:
  - choose:
      - conditions:
          - condition: trigger
            id: night_mode_on
        sequence:
          - action: switch.turn_on
            target:
              entity_id: switch.my_fridge_night_mode
      - conditions:
          - condition: trigger
            id: night_mode_off
        sequence:
          - action: switch.turn_off
            target:
              entity_id: switch.my_fridge_night_mode
mode: single
```

{% enddetails %}

## 数据更新

**Liebherr** 集成每 5 分钟刷新一次家电列表，以发现新增或移除的家电。家电状态更新（如温度和运行模式）由 SmartDevice HomeAPI 云服务实时独立推送。

## 已知限制

- 云依赖：此集成需要互联网连接才能与 Liebherr SmartDevice HomeAPI 云服务通信。如果您的互联网连接中断，您将无法通过 Home Assistant 控制您的家电。
- Beta API：SmartDevice HomeAPI 目前处于 Beta 阶段。随着 Liebherr 持续开发该 API，功能可能会发生变化。
- API 密钥限制：API 密钥只能从 SmartDevice 应用中复制一次。如果丢失，您需要生成一个新的密钥。
- 仅限已连接的设备：只有通过 Wi-Fi 主动连接到互联网的家电才会出现在 Home Assistant 中。已注册但未连接的家电无法访问。

## 故障排除

{% details "设置期间出现连接错误" %}

**症状：** 配置流程显示连接错误

在尝试设置集成时，Home Assistant 无法建立与 Liebherr SmartDevice HomeAPI 云服务的连接。

要解决此问题，请尝试以下步骤：

1. 检查互联网连接：
   - 确保您的 Home Assistant 实例具有有效的互联网连接。
   - 验证您可以从您的网络访问 `https://home-api.smartdevice.liebherr.com`。

2. 验证 API 密钥：
   - 仔细检查您是否从 SmartDevice 应用复制了完整的 API 密钥。
   - 确保没有多余的空格或字符。

3. 检查 API 状态：
   - SmartDevice HomeAPI 是一项 Beta 服务，偶尔可能不可用。
   - 等待几分钟后再试。

4. 重新生成 API 密钥（如有需要）：
   - 如果您怀疑 API 密钥无效，请在 SmartDevice 应用中生成一个新密钥（**Settings** > **Become a beta tester** > **Generate new key**）。

{% enddetails %}

{% details "API 密钥无效或已过期" %}

**症状：** 设置期间出现“身份验证无效”错误，或集成显示“需要重新配置”状态

API 密钥不正确、已过期，或已在 SmartDevice 应用中重新生成。如果服务端发生更改导致您的凭据失效，也可能出现这种情况。

要解决此问题，请生成新的 API 密钥并更新集成：

1. 在 SmartDevice 应用中，前往 **Settings** > **Become a beta tester** > **Generate new key**。
2. 立即复制新的 API 密钥（只能复制一次）。
3. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
4. 找到 **Liebherr** 集成并选择 **Reconfigure**（重新配置）。
5. 输入新的 API 密钥并选择 **Submit**（提交）。

{% note %}
在 SmartDevice 应用中生成新的 API 密钥将使您之前的密钥失效。生成新密钥后，请立即更新 Home Assistant。
{% endnote %}

{% enddetails %}

{% details "设置后未找到设备" %}

**症状：** 设置完成但未出现任何设备

API 密钥有效，但目前没有家电连接到 Liebherr SmartDevice 云服务。

1. 检查家电连接：
   - 打开 SmartDevice 应用，验证您的家电显示为已连接（而不仅仅是已注册）。
   - 确保您的家电具有有效的 WiFi 连接。

2. 重新连接家电：
   - 如果您的家电在应用中显示为已断开连接，请将其重新连接到您的 WiFi 网络。
   - 按照[设置说明](https://go.liebherr.com/cb2ct1)重新连接。

3. 等待同步：
   - 重新连接家电后，等待几分钟让其与云服务同步。
   - 再次尝试设置集成。

{% enddetails %}

{% details "家电变为不可用" %}

**症状：** 实体显示为不可用

集成与 Liebherr 云服务的连接丢失。这可能是由于互联网连接问题、API 服务中断或家电离线状态导致的。

1. 检查 API 速率限制：
   - 如果您在短时间内执行了大量操作，API 可能会临时对您的请求进行速率限制。
   - 等待几分钟让速率限制重置，家电应会重新变为可用。

2. 检查互联网连接：
   - 确保您的 Home Assistant 实例具有稳定的互联网连接。
   - 验证您的家电已连接到 Wi-Fi，并在 SmartDevice 应用中显示为在线。

3. 检查 API 服务状态：
   - SmartDevice HomeAPI 是一项 Beta 服务，偶尔可能不可用。
   - 等待几分钟让服务恢复。

4. 重启集成：
   - 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
   - 选择 **Liebherr** 集成。
   - 选择三点菜单 {% icon "mdi:dots-vertical" %} 并选择 **Reload**（重新加载）。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

移除集成后，您的 API 密钥在 SmartDevice 应用中仍然有效。要撤销访问权限，请在应用中生成一个新的 API 密钥，这将使旧密钥失效。
