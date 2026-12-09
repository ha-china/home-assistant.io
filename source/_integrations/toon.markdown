---
description: 关于如何在 Home Assistant 中集成 Eneco Toon/Engie Electrabel Boxx/Viesgo 的说明。
ha_release: 0.56
ha_domain: toon
---

**Toon** {% term integration %} 平台可用于控制您的 Quby Toon 温控器，目前该产品以下列品牌销售：

- Eneco Toon
- Engie Electrabel Boxx
- Viesgo Toon

此集成为您的 Toon 温控器添加一个气候（climate）设备，还提供一些开关，让您可以控制温控器的程序和度假模式。

此外还提供能耗、电力和燃气用量的传感器、太阳能产电的传感器，以及多个二进制传感器，例如锅炉燃烧器开/关、生活热水和锅炉健康状态等。

## 前提条件

- 拥有受支持提供商（Eneco、Engie Electrabel 或 Viesgo）之一的有效付费 Toon 订阅。该集成与 Toon 云服务通信，需要有效的订阅。
- 一个免费的 Toon API 开发者账户（参见以下步骤）。

## 设置开发者账户

1. 访问 [Toon API 开发者网站](https://developer.toon.eu/)，并[登录](https://developer.toon.eu/user/login)。如果您还没有账户，请[创建一个账户](https://developer.toon.eu/user/register)。
2. 打开“[My Apps](https://developer.toon.eu/user/me/apps)”页面，点击右上角的“Add a new App”按钮。
3. “Add App”页面显示一个包含两个字段的表单：
   - **App Name**：可以是任何您喜欢的名称，例如“Home Assistant”即可。
   - **Callback URL**：`https://my.home-assistant.io/redirect/oauth`。
4. 点击“Create App”完成创建过程。
5. 再次打开“[My Apps](https://developer.toon.eu/user/me/apps)”页面，点击您刚刚创建的应用。
6. 您需要记下此时显示的代码：“Consumer Key”和“Consumer Secret”。
7. 将以下 Toon 配置添加到您的 {% term "`configuration.yaml`" %} 中，并重启 Home Assistant。

```yaml
# Example configuration.yaml entry
toon:
  client_id: YOUR_CONSUMER_KEY
  client_secret: YOUR_CONSUMER_SECRET
```

{% configuration %}
client_id:
  description: Toon API Consumer Key。
  required: true
  type: string
client_secret:
  description: Toon API Consumer Secret。
  required: true
  type: string
{% endconfiguration %}

{% include integrations/config_flow.md %}

{% details "I have manually disabled My Home Assistant" %}

如果您的安装中没有 [My Home Assistant](/home-assistant/integrations/my)，
您可以改用 `<HOME_ASSISTANT_URL>/auth/external/callback` 作为回调 URL。

`<HOME_ASSISTANT_URL>` 必须与配置/身份验证过程中使用的地址相同。

内部示例：`http://192.168.0.2:8123/auth/external/callback`、`http://homeassistant.local:8123/auth/external/callback`。"

{% enddetails %}

## 二进制传感器

Toon 集成提供以下二进制传感器：

- Boiler Burner（仅限 OpenTherm）
- Boiler Heating*（仅限 OpenTherm）
- Boiler Module Connection*
- Boiler Preheating*（仅限 OpenTherm）
- Boiler Status（仅限 OpenTherm）
- Hot Tap Water（仅限 OpenTherm）
- OpenTherm Connection*（仅限 OpenTherm）
- Thermostat Program Override*

标记为 `*` 的二进制传感器[默认已禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，但可以在 UI 中通过点击设备并启用特定实体来启用。

## 气候

Toon 气候平台允许您与 Toon 温控器交互。

Home Assistant 支持 Toon 的四种预设模式：`Comfort`、`Home`、`Away` 和 `Sleep`。
它还支持手动设置温度。

Toon 没有禁用预设的选项。当温控器的值发生更改时，预设会自动取消。

## 传感器

Toon 集成提供以下传感器：

- Average Daily Energy Usage*
- Average Daily Gas Usage*
- Average Daily Water Usage*
- Average Gas Usage
- Average Power Usage*
- Average Water Usage*
- Average Solar Power Production to Grid*（仅限太阳能模块）
- Boiler Modulation Level*（仅限 OpenTherm）
- Current Gas Usage
- Current Power Usage
- Current Power Usage Covered By Solar（仅限太阳能模块）
- Current Solar Power Production（仅限太阳能模块）
- Current Water Usage*
- Electricity Meter Feed IN Tariff 1*
- Electricity Meter Feed IN Tariff 2*
- Electricity Meter Feed OUT Tariff 1*
- Electricity Meter Feed OUT Tariff 2*
- Energy Cost Today
- Energy Produced To Grid Today*（仅限太阳能模块）
- Energy Usage From Grid Today*（仅限太阳能模块）
- Energy Usage Today
- Gas Cost Today
- Gas Meter
- Gas Usage Today
- Humidity*
- Max Solar Power Production Today（仅限太阳能模块）
- Solar Energy Produced Today（仅限太阳能模块）
- Solar Power Production to Grid（仅限太阳能模块）
- Temperature
- Water Meter*
- Water Usage Today*
- Water Cost Today*

标记为 `*` 的传感器默认已禁用，但可以在 UI 中通过点击设备并启用特定实体来启用。

## 开关

Toon 集成提供以下开关：

- Thermostat Holiday Mode
- Thermostat Program
