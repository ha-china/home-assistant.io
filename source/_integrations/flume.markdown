---
description: 关于 Flume 传感器的文档。
ha_release: 0.103
ha_domain: flume
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Flume** {% term integration %} 将显示指定设备 ID 的当前 [Flume](https://flumewater.com/) 状态。

Flume 监控您家用水表的实时状态。让最终用户能够检测微小泄漏、获取家庭用水量的实时信息、设置用水目标和预算，并在出现可疑用水活动时接收推送通知。

{% include integrations/config_flow.md %}

您可以在[设置页面](https://portal.flumewater.com/#settings)的“API Access”下找到您的 Client ID 和 Client Secret。

要将 `Flume` 添加到您的安装中，请在界面中转到 {% my integrations title="**Settings** > **Devices & services**" %}，点击带有 `+` 号的按钮，然后从集成列表中选择 **Flume**。

## 通知

Flume 通知每 5 分钟获取一次，可通过 `flume.list_notifications` 动作使用。某些通知可通过以下二进制传感器获取：

- 高流量
- 检测到漏水

要清除这些通知，请使用您的 Flume 应用或 [Flume 通知门户](https://portal.flumewater.com/notifications)。**高流量**和**检测到漏水**传感器会一直保持开启，直到您清除为止。

**电池**和**连接**传感器不使用通知。它们直接报告您的 Flume 设备所报告的内容，并且每小时检查一次。更换电池后，电池状态会自行更新，无需您清除任何内容。**低电量**通知会保留在您的 Flume 应用中，以及 `flume.list_notifications` 响应中，直到您将其清除。

发送最近用水警报的 Home Assistant 通知的自动化示例：

```yaml
alias: "Notify: flume"
triggers:
  - trigger: time_pattern
    minutes: /5
actions:
  - action: flume.list_notifications
    data:
      config_entry: 1234 # replace this with your config entry id
    response_variable: notifications
  - if:
      - condition: template
        value_template: >-
          {{ notifications.notifications | selectattr('type', 'equalto', 1) | 
          sort(attribute == ('created_datetime', reverse == true) | length > 0 }}
    then:
      - action: notify.all
        data:
          message: >-
            {%- set usage_alert == notifications.notifications |
            selectattr('type', 'equalto', 1) |
            sort(attribute == 'created_datetime', reverse == true) | first %}
            {{ usage_alert.message }}
          title: >-
            {%- set usage_alert == notifications.notifications |
            selectattr('type', 'equalto', 1) |
            sort(attribute == 'created_datetime', reverse=true) | first %}
            {{ usage_alert.title }}
```

## 二进制传感器配置

以下 YAML 会创建一个二进制传感器。这要求默认传感器已成功配置。

```yaml
# Example configuration.yaml entry
template:
  - binary_sensor:
    - name: "Flume Flow Status"
      state: >-
        {{ states('sensor.flume_sensor') != "0" }}
```
