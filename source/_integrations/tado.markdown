---
description: 将 Tado 设备与 Home Assistant 集成的说明。
ha_release: 0.41
ha_domain: tado
---

**Tado** {% term integration %} 平台用作 [my.tado.com](https://my.tado.com/) 网站的接口。

Home Assistant 目前支持以下设备类型：

- 二进制传感器（Binary sensor）- 用于地理区域（zone）的一些附加信息。
- 温控（Climate）- 用于每个 Tado 地理区域。
- 热水器（Water heater）- 用于热水器地理区域。
- [在线检测](#presence-detection)
- 传感器（Sensor）- 用于地理区域的一些附加信息。
- 天气（Weather）- 用于 Tado 家庭所在位置的当前天气信息。
- 开关（Switch）- 用于控制受支持设备的童锁。
- 选择（Select）- 用于选择为某个地理区域服务的供暖回路。

Tado 温控器是联网温控器。[my.tado.com](https://my.tado.com/) 上有一个非官方 API，其网站以及本组件都在使用该 API。

它目前支持显示当前温度、设定温度和当前运行模式。运行模式可以设置为手动、自动和关闭。如果不再有用户在家，所有 Tado 地理区域都会显示离家状态（仅限 Tado Auto-Assist）。相关步骤请参阅[更改在家模式](#changing-the-presence-mode)。

{% include integrations/config_flow.md %}

## 连接 Tado

自 **2025 年 3 月 21 日**起，Tado 更改了身份验证方式。这意味着需要执行以下几个额外步骤才能登录：

1. 设置此集成时，集成会生成一个“设备代码”（Device Code），并提供一个指向 Tado 身份验证服务器的 URL。
2. 访问该 URL 并确认“设备代码”（通常它会自动复制）。
3. 按照步骤登录并验证您的账户。
4. 身份验证完成后，返回 Home Assistant。等待几秒钟让加载界面完成。现在您已连接到 Tado！

{% important %}
自 **2026 年 1 月 1 日**起，Tado 对 API 实施了严格的速率限制。该速率限制基于每日配额，且因订阅类型而异。如果受到影响，Tado 集成将无法进行身份验证和/或接收新数据。这将导致集成无法正常工作。重置时间为欧洲中部时间（CET）12:00。

建议根据您的需要使用[自定义轮询间隔](#defining-a-custom-polling-interval)。
{% endimportant %}

### 迁移到新的身份验证方式

默认情况下，当需要使用新的登录方式进行重新身份验证时，集成会检测到并提示重新身份验证操作。请按照[连接 Tado](#connect-with-tado) 中描述的步骤操作。

## 不支持的设备类型

新的 Tado X 设备不受此集成支持。Tado X 使用不同的 API，而 Tado 不允许第三方访问该 API，因此无法添加云端支持。要在 Home Assistant 中使用 Tado X 设备，请通过 [Matter 集成](/home-assistant/integrations/matter)连接它们，这需要一个 Thread 边界路由器。

## 更改在家模式

您可以从任意 Tado 温控实体更改整个 Tado 家庭的在家模式：

1. 前往 **设置** > **设备与服务** > **Tado**，然后选择一个 Tado 温控实体以打开其对话框。
2. 选择 **预设**（Preset）控件。
3. 选择 **在家**（Home）或 **离家**（Away）。如果您的 Tado 账户支持自动地理围栏（Tado Auto-Assist），您还可以选择 **自动**（Auto）。

所选的在家模式适用于整个 Tado 家庭，而不仅仅是该温控实体所代表的地理区域。

## 在线检测

Tado 设备追踪器使用 [Tado 智能温控器](https://www.tado.com/)及其基于智能手机地理位置围栏的人员在线检测功能。

此追踪器使用 Tado API 来确定移动设备是否在家。

默认情况下，Tado 设备追踪器会追踪 Tado 已知的与您的家庭关联的所有设备。Tado 应用需要为设备启用 `Geolocation`（地理位置）权限才能被追踪。

您的设备必须至少在家一次，之后才会显示为 *在家*（home）或 *离家*（away）。
对 Tado API 进行在线信息轮询的频率最多为每 30 秒一次。

请注意，Tado (v2) API 不提供设备的 GPS 位置，只提供方位，因此 Home Assistant 仅使用 `home`/`not-home` 状态。

## 数据更新

该集成通常每五分钟更新一次。有关如何定义自定义轮询间隔的更详细步骤，请按照以下步骤操作。

### 定义自定义轮询间隔

{% include common-tasks/define_custom_polling.md %}

{% include integrations/actions.md %}
