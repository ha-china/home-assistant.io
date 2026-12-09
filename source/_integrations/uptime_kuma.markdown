---
description: 将 Uptime Kuma 与 Home Assistant 集成的说明。
ha_release: 2025.8
ha_domain: uptime_kuma
---

**Uptime Kuma** {% term integration %} 将 Home Assistant 与您的 Uptime Kuma 监控工具连接起来。

## 关于 Uptime Kuma

Uptime Kuma 是一款开源、免费且易于使用的自托管监控工具，用于跟踪网站、应用程序和其他服务的在线状态和性能。

## 此集成的用途

此集成允许您直接在 Home Assistant 中跟踪 **Uptime Kuma** 监控项的状态。您可以在仪表盘、自动化和脚本中使用这些实体，以响应服务中断或在智能家居设置中监控在线状态趋势。

## 前提条件

要设置 **Uptime Kuma** 集成，您需要一个 **API 密钥**和您的 Uptime Kuma 实例的 **URL**（例如：`https://uptime.example.org`）。

您的 Uptime Kuma 实例必须运行 2.0.0 或更高版本。

您可以通过登录您的 Uptime Kuma 实例，导航到 **Settings** > **API Keys**，然后选择 **Add API Key** 来创建 API 密钥。

{% include integrations/config_flow.md %}

{% configuration_basic %}
"URL":
  description: "您的 Uptime Kuma 实例的地址。例如：`https://uptime.example.com`。"
"Verify SSL certificate":
  description: "为安全连接启用 SSL 证书验证。"
"API key":
  description: "用于向您的 Uptime Kuma 实例进行身份验证的 API 密钥。"
{% endconfiguration_basic %}

## 传感器

- **Status（状态）**：监控项的当前状态。可能的状态：*up*、*down*、*pending* 或 *maintenance*。
- **Response time（响应时间）**：上次状态检查所花费的时间（毫秒）。
- **Certificate expiry（证书到期）**：SSL 证书到期前剩余的天数。
- **Monitor type（监控类型）**：正在执行的检查类型（例如 HTTP(s)、TCP、ping）。
- **Monitored hostname（被监控的主机名）**：被监控的主机名或 IP 地址（如适用）。
- **Monitored port（被监控的端口）**：被监控服务使用的端口号（如适用）。
- **Monitored URL（被监控的 URL）**：被监控服务的完整 URL（如适用）。
- **Uptime (1/30/365 days)（在线率，1/30/365 天）**：以百分比表示的在线率，基于 1、30 或 365 天的滑动窗口计算。
- **Response time Ø (1/30/365 days)（平均响应时间，1/30/365 天）**：基于 1、30 或 365 天的滑动窗口计算的平均响应时间。
- **Tags（标签）**：分配给监控项的标签数量。完整的标签列表可作为状态属性查看。

## 更新

- **Uptime Kuma version（Uptime Kuma 版本）**：更新实体指示 Uptime Kuma 是否为最新版本，或者是否有更新的 Uptime Kuma 版本可用。有关如何更新您的 Uptime Kuma 实例的更多信息，请参阅[文档](https://github.com/louislam/uptime-kuma/wiki/%F0%9F%86%99-How-to-Update)。如果您使用的是适用于 Home Assistant 的 Uptime Kuma 社区应用（以前称为 Uptime Kuma 附加组件），一旦 Uptime Kuma 社区应用更新，您将在 Home Assistant 中收到更新通知。

## 自动化

从此自动化示例开始，创建一个根据监控项状态改变颜色的 Uptime Kuma 警告灯。

{% details "Example YAML configuration" %}

```yaml
actions:
  - choose:
      - conditions:
          - condition: state
            entity_id: sensor.uptime_kuma_my_service
            state: down
        sequence:
          - action: light.turn_on
            data:
              color_name: red
            target:
              entity_id: light.warning_light
      - conditions:
          - condition: state
            entity_id: sensor.uptime_kuma_my_service
            state: pending
        sequence:
          - action: light.turn_on
            data:
              color_name: yellow
            target:
              entity_id: light.warning_light
      - conditions:
          - condition: state
            entity_id: sensor.uptime_kuma_my_service
            state: maintenance
        sequence:
          - action: light.turn_on
            data:
              color_name: blue
            target:
              entity_id: light.warning_light
      - conditions:
          - condition: state
            entity_id: sensor.uptime_kuma_my_service
            state: up
        sequence:
          - action: light.turn_on
            data:
              color_name: green
            target:
              entity_id:
                - light.warning_light
triggers:
  - trigger: state
    entity_id:
      - sensor.uptime_kuma_my_service
```

{% enddetails %}

## 示例

### 全局状态二进制传感器

如果您想要一个反映 Uptime Kuma 监控项全局状态的单一二进制传感器，您可以创建一个模板二进制传感器。只要一个或多个选定的监控项处于问题状态（例如 down、pending 或 maintenance），此传感器就会报告问题。

1. 打开您的 Home Assistant 仪表盘。
2. 转到 {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}。
3. 选择 **Create helper**。
4. 转到 **Templates** > **Binary sensor**。
5. 填写名称，例如 **Uptime Kuma global status**。
6. 选择设备类别 **problem**。
7. 粘贴以下状态模板：

{% raw %}

```jinja
{% set problems = ['down', 'pending', 'maintenance'] %}
{% set has_label = 'my-label' %}
{% set entities = integration_entities('uptime_kuma') | select('match', 'sensor.*_status*') %}
{% set alerts = expand(entities) | selectattr('state', 'in', problems ) | selectattr('entity_id', 'in', label_entities(has_label))  | list %}
{{ alerts | count }}
```

{% endraw %}

{% important %}

- 将 `my-label` 替换为您实际的标签名称。
- 如果您的 Home Assistant 语言或实体命名不同，请调整 `sensor.*_status*`。
- 将所选标签添加到您希望包含在此全局检查中的所有 Uptime Kuma 状态传感器。

{% endimportant %}

## 数据更新

此集成每 30 秒从您的 Uptime Kuma 实例检索一次数据。

## 已知限制

- 已暂停的监控项不会通过 API 公开，因此 Home Assistant 无法区分已删除的监控项和已暂停的监控项。因此，如果您删除了一个 Uptime Kuma 监控项，则必须手动删除 Home Assistant 中相应的设备条目。

{% note %}

要从 Home Assistant 中移除监控项，请转到 {% my integration domain="uptime_kuma" title="**Settings** > **Devices & services** > **Uptime Kuma**" %}，选择要移除的设备条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单。然后选择 **Remove device**。

{% endnote %}

## 故障排除

**Uptime Kuma** 集成依赖活动的互联网连接与您的 Uptime Kuma 实例通信，除非它在本地运行。如果遇到问题，请验证您的网络连接是否稳定，以及您的 Uptime Kuma 实例是否可访问。

无论如何，在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重新启动集成，一旦问题再次出现，再次停止调试日志（*调试日志文件将自动开始下载*）。此外，如果仍然可行，请同时下载[诊断](/home-assistant/integrations/diagnostics)数据。如果您已收集了调试日志和诊断数据，请在问题报告中一并提供。

## 移除集成

可以按照以下步骤移除此集成：

{% include integrations/remove_device_service.md %}

4. 现在，您可以从 Uptime Kuma 中删除用于 Home Assistant 的 API 密钥，除非它也被其他集成或应用程序使用。
