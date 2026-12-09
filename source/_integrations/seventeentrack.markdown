---
description: 关于如何在 Home Assistant 中使用 17track.net 数据的说明
ha_release: 0.83
ha_domain: seventeentrack
---

**17TRACK** {% term integration "integration 集成" %} 允许用户获取与其 [17track.net](https://www.17track.net) 账户关联的包裹数据。该集成会创建汇总传感器（显示处于某种当前状态（例如“运输中”）的包裹数量），同时也会为账户中的每个包裹创建单独的传感器。

{% important %}
尽管 17track.net 网站声明账户密码不能超过 16 个字符，但用户实际上可以设置超过 16 个字符的密码。这些密码**无法**在所使用的 API 上正常工作。因此，请确保您的 17track.net 密码不超过 16 个字符。
{% endimportant %}

{% include integrations/config_flow.md %}

## 包裹状态

[17track 的 API](https://api.17track.net/en/doc) 提供以下追踪状态。该集成为每种状态创建一个传感器，其中包含处于该状态的包裹。传感器显示的值为处于该状态的包裹数量。

- 未找到
- 运输中
- 已过期
- 待取件
- 未送达
- 已送达
- 已退回

## 示例

### 仪表盘汇总卡片

要在仪表盘上显示包裹信息，首先创建一个基于触发器的模板传感器，用于调用 `seventeentrack.get_packages` 动作：

```yaml
template:
  - trigger:
      - trigger: time_pattern
        hours: /1
      - trigger: homeassistant
        event: start
    action:
      - action: seventeentrack.get_packages
        data:
          config_entry_id: YOUR_CONFIG_ENTRY_ID
          package_state:
            - in_transit
        response_variable: result
    sensor:
      - name: "Packages in transit"
        unique_id: packages_in_transit
        state: "{{ result.packages | count }}"
        attributes:
          packages: "{{ result.packages }}"
```

然后使用模板化的 Markdown 卡片列出所有运输中的包裹及其状态：

```yaml
type: markdown
title: Packages in transit
content: >
  {% for package in state_attr('sensor.packages_in_transit', 'packages') %}

  - **{{ package.friendly_name }} ({{ package.tracking_number }}):** {{
  package.info_text }}

  {% endfor %}
```

{% tip %}
要查找您的 `config_entry_id`，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 17Track 集成，点击三点菜单，然后选择 **Copy entry ID**。
{% endtip %}

{% include integrations/actions.md %}
