---
description: 关于如何将使用 Overkiz IoT 平台的网关与 Home Assistant 集成的说明。
ha_release: 2022.2
ha_domain: overkiz
---

Overkiz（由 Somfy 提供）IoT 平台被许多不同的厂商使用，例如 Somfy、Hitachi 和 Atlantic。本集成允许用户通过 Overkiz API 将其设备集成到 Home Assistant 中。

## 支持的厂商

- Atlantic Cozytouch
- Bouygues Flexom
- Hexaom HexaConnect
- Hitachi Hi Kumo
- Nexity Eugénie
- Rexel Energeasy Connect
- Sauter Cozytouch
- Simu LiveIn2
- Somfy TaHoma
- Thermor Cozytouch
- Ubiwizz

来自 60 个品牌的 6000 多种设备与 Overkiz 平台兼容。本集成将获取您的设备，并将它们映射到相应的 Home Assistant 平台。

### 本地 API 支持

本地 API 的可用性取决于您的具体网关。以下网关支持本地 API：

- Somfy Connexoon IO
- Somfy Connexoon RTS
- Somfy TaHoma v2
- Somfy TaHoma Beecon
- Somfy TaHoma Switch
- Rexel Energeasy Connect Rail Din
- Rexel Energeasy Connect V2
- Rexel Energeasy Connect V3
- Rexel Energeasy Connect V3 Rail Din

{% include integrations/config_flow.md %}

Overkiz 集成同时支持 Overkiz 云端 API 和本地 API（仅部分网关支持）。使用兼容的网关，您可以进行本地连接，从而在没有互联网连接的情况下控制设备。首先选择您用来控制设备的服务器或应用。

### 登录 Overkiz（云端 API）

{% configuration_basic %}
"Username":
  description: "您的 Overkiz 云端账户的用户名（即您在 IoT 应用中使用的账户）。"
Password:
  description: "您的 Overkiz 云端账户的密码（即您在 IoT 应用中使用的账户）。"
{% endconfiguration_basic %}

### 登录 Rexel Energeasy Connect（云端 API）

如果您选择 Rexel Energeasy Connect 作为服务器，则需要通过浏览器登录，而不是在 Home Assistant 中输入用户名和密码。

1. 选择 Rexel Energeasy Connect 后，您将被带到 Rexel 登录页面。
2. 使用您在 Energeasy Connect 应用中使用的账户登录，并授权 Home Assistant。
3. 如果您的账户拥有多个网关，请选择要添加的网关。

### 登录 Overkiz（本地 API）

要通过本地 API 将 Home Assistant 连接到您的网关，您需要一个[兼容的网关](#local-api-support)和一个令牌（token）。生成此令牌的方式取决于您的网关。

场景和气候实体（climate entity）**不**支持通过本地 API 使用。

{% tabbed_block %}
- title: Somfy TaHoma
  content: |

    在 Somfy 网关上，您可以通过在 TaHoma by Somfy 应用中启用 [Somfy TaHoma 开发者模式](https://github.com/Somfy-Developer/Somfy-TaHoma-Developer-Mode?tab=readme-ov-file#getting-started)来生成令牌：

    1. 在您的设备上打开 TaHoma by Somfy 应用。
    2. 前往 **Account**（账户）> **Configure the installation**（配置安装）> **Access the parameters of your TaHoma box**（访问您的 TaHoma 盒子的参数）。
    3. 通过连续点击七次网关的 PIN 码（例如 `2001-1234-5678`）来激活开发者模式。
    4. 生成一个令牌以验证您的请求。

    更多详情，请遵循[官方说明](https://github.com/Somfy-Developer/Somfy-TaHoma-Developer-Mode?tab=readme-ov-file#getting-started)。

- title: Rexel Energeasy Connect
  content: |

    在 Rexel Energeasy Connect 网关上，您可以在 Energeasy Connect 应用中生成令牌：

    1. 打开 Energeasy Connect 应用，前往 **Settings**（设置）> **My home**（我的家）> **Maintenance**（维护）。
    2. 选择您的网关，然后选择 **Local API**（本地 API）。
    3. 生成一个令牌以验证您的请求。

    更多详情，请参阅 [Rexel 关于激活本地 API 的说明](https://assistance.energeasyconnect.com/hc/fr/articles/21853189930652-Activation-de-l-API-Locale-HTTP)（法语）。
{% endtabbed_block %}

{% configuration_basic %}
"Host":
  description: "您的 Overkiz 网关的主机名或 IP 地址。主机名是您的网关 PIN 码 + .local:8443（例如 1234-4567-8912.local）。"
"Token":
  description: "由用于控制您设备的应用生成的令牌。"
Verify SSL:
  description: "验证您网关的 SSL 证书。此选项仅在使用主机名连接时可用。"
{% endconfiguration_basic %}

要稍后调整这些设置，或在云端 API 和本地 API 之间切换，请[重新配置集成](#reconfiguring-the-integration)。

### 重新配置集成

集成设置完成后，您可以在不移除并重新添加的情况下更改 Home Assistant 连接网关的方式。例如，您可以：

- 在云端 API 和本地 API 之间切换。
- 更改网关的主机。

要重新配置集成：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **Overkiz** 集成卡片。
3. 在网关列表中，找到您要重新配置的网关。
4. 在该网关旁边，选择三点菜单（{% icon "mdi:dots-vertical" %}），然后选择 **Reconfigure**（重新配置）。

{% include integrations/actions.md %}

## 数据更新

本集成获取数据的频率取决于您的连接方式：

- 通过本地 API 连接时，每 5 秒轮询一次。
- 通过云端 API 连接时，每 30 秒轮询一次。
- 通过云端 API 连接且您只有无状态设备（例如 RTS）时，每小时轮询一次，以减少对 Overkiz API 的不必要负载。

## 已知限制

### 不支持的硬件

某些出现在您厂商应用中的设备可能不使用 Overkiz 平台，因此无法通过 Overkiz API 访问。例如，Somfy Protect 设备和部分 Atlantic Cozytouch 设备不受本集成支持。

如果您有不受 Overkiz 集成支持的 Cozytouch 设备，您可以探索由社区创建的[自定义组件](https://github.com/gduteil/cozytouch)。这些组件可能为其他 Cozytouch 设备提供支持。

### 不支持 Zigbee、Z-Wave、Hue 和 Sonos 设备

尽管大多数 Overkiz 网关支持添加 Zigbee、Z-Wave、Hue 和 Sonos 设备，但 Overkiz 集成不支持这些设备。所有这些平台在 Home Assistant 中都有原生集成，它们提供更频繁的状态更新，并且功能更丰富。

### 无状态 RTS 窗帘

RTS 窗帘不会将其状态报告回网关，因此 Home Assistant 在控制它们之后无法跟踪其状态。如果您只从 Home Assistant 控制 RTS 窗帘，可以使用[模板窗帘（template cover）](/home-assistant/integrations/template/#cover)创建一个有状态的窗帘实体。这将帮助您跟踪当前状态（打开或关闭），并在自动化和场景中使用该窗帘。

在此示例中，将 `cover.rts_test_shutter` 替换为您 RTS 窗帘的实体 ID。

```yaml
# Example configuration.yaml entry
template:
  - cover:
      - name: "Stateful RTS test shutter"
        unique_id: stateful_rts_test_shutter
        # Default when the cover has no state or position template
        optimistic: true
        open_cover:
          - action: cover.open_cover
            target:
              entity_id: cover.rts_test_shutter
        close_cover:
          - action: cover.close_cover
            target:
              entity_id: cover.rts_test_shutter
        stop_cover:
          - action: cover.stop_cover
            target:
              entity_id: cover.rts_test_shutter
```

### 同时设置位置和倾斜角度的场景和自动化

如果场景或自动化同时设置窗帘的位置和倾斜角度，Home Assistant 会将其作为两个单独的动作发送：先[设置窗帘位置](/home-assistant/actions/cover.set_cover_position/)，然后[设置窗帘倾斜位置](/home-assistant/actions/cover.set_cover_tilt_position/)。在 Somfy 百叶帘和类似的 io-homecontrol 电机上，第二个命令会在第一个命令仍在执行时将其中断，因此窗帘只会短暂地抖动一下，而无法到达目标位置和倾斜角度。

要以一个平滑的动作将窗帘移动到目标位置和倾斜角度，请改用[设置窗帘位置和倾斜角度](/home-assistant/actions/overkiz.set_cover_position_and_tilt/)动作。

### 由加热级别驱动的 Atlantic 毛巾烘干机

网关不会报告加热增强（boost）及其结束时间，因此 Home Assistant 会跟踪它自己启动的加热增强。
它也不会报告在毛巾烘干机本身上所做的更改。

- 在毛巾烘干机上或从厂商应用中启动的加热增强不会显示在 Home Assistant 中。
- 当一个 Home Assistant 不知道的加热增强正在运行时，从 Home Assistant 更改预设可能会失败。
- 如果您在 Home Assistant 启动的加热增强期间选择了另一个预设，该加热增强会结束，新预设将在几秒钟后生效。

### 排查本地 API 的连接问题

如果您的实体频繁短暂地变为不可用，这通常表明 Home Assistant 与您的网关之间存在连接问题。为提高可靠性，请尝试使用网关的 IP 地址而不是 `gateway-xxxx-xxxx-xxx.local` 主机名进行连接。

要在不移除并重新添加集成的情况下更改主机，请[重新配置集成](#reconfiguring-the-integration)。

### Overkiz API 限制

**并非所有设备都会广播设备状态变化**

某些 Overkiz 设备不会广播状态变化。为了更新它们的状态，厂商应用（例如 Somfy TaHoma）会在打开时请求状态更新。然后，该应用通过 Overkiz 集成同样监听的事件广播这些状态。Overkiz 集成无法复制这种行为，因为它不知道您何时访问 Home Assistant 仪表盘或运行自动化。

因此，Home Assistant 中某些 Overkiz 设备的状态可能并不总是最新的。

**服务器繁忙，请稍后再试。（执行次数过多）**

在高峰时段，Overkiz 平台可能无法执行您的命令。集成会尝试重试此命令，但不保证一定成功。

**网关上的执行队列已满**

网关维护一个有限的执行队列（大约 10 个请求）。如果您同时命令许多设备（例如通过分组），可能会达到此限制并看到 `EXEC_QUEUE_FULL` 错误。

为帮助避免这种情况，集成会自动将紧密发送的命令批量合并为单个请求，因此大多数日常自动化和分组都保持在限制范围内。如果您仍然遇到此错误，请在相应的应用中创建一个场景，将其与集成同步，然后改为调用该场景。

### 通过本地 API 的设备支持

由于本地 API 的限制，各种传感器、场景和气候实体**不**支持通过 Somfy TaHoma 开发者模式使用。如果您的设备在云端 API 下可以工作但在本地 API 下不行，这是本地 API 的固有限制，无法解决。

### 通过 HomeKit 的设备支持

如果您的网关（例如 Somfy Connectivity Kit）支持 HomeKit，则会在 Home Assistant 中添加一个名为 **HomeKit Setup Code** 的传感器。要配置 [HomeKit Controller](/home-assistant/integrations/homekit_controller/) 集成以进行本地控制，请按照以下步骤操作：

1. 在 Home Assistant 中找到 **HomeKit Setup Code** 传感器。
2. 从该传感器中获取设置码的值。
3. 使用此设置码在 Home Assistant 中配置 [HomeKit Controller](/home-assistant/integrations/homekit_controller/) 集成。

仅[有限的设备集通过 HomeKit 受支持](https://service.somfy.com/downloads/nl_v5/tahoma-homekitcompatibilitylist_eng.pdf)。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
