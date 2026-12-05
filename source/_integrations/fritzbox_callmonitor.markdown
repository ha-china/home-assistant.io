---
description: 有关如何将 FRITZ!Box 路由器的来电监视器集成到 Home Assistant 的说明。
ha_release: 0.27
ha_domain: fritzbox_callmonitor
---

**FRITZ!Box Call Monitor** {% term integration %} 集成监视 [FRITZ!Box](https://en.fritz.com/products/fritzbox/) 路由器（由 FRITZ!，前身为 AVM）在 TCP 端口 1012 上暴露的来电监视功能。它会呈现 `idle`、`ringing`、`dialing` 或 `talking` 等值，并将相关的电话号码包含在状态属性中。
它还可以访问路由器的内部电话簿，查找与电话号码对应的姓名，并将其存储在状态属性中。

## 前提条件

要在您的安装中使用 FRITZ!Box 来电监视器，必须创建一个至少具有 `Voice messages, faxes, FRITZ!App Fon and call list` 权限的用户：

1.  通过 `fritz.box` 或您的 FRITZ!Box 的 IP 地址（例如 `192.168.1.1`）打开网页用户界面。
2.  使用您的管理员用户凭据登录。默认管理员用户凭据可以在您的 FRITZ!Box 底部找到。
3.  导航到 **System** > **FRITZ!Box User**。
4.  点击 `Add User` 按钮。
5.  启用 `User account enabled` 选项。
6.  输入用户名和密码。
7.  勾选 `Voice messages, faxes, FRITZ!App Fon and call list` 旁边的权限复选框。
8.  点击 `Apply` 按钮。

您还需要 Home Assistant 能够通过网络访问您的 FRITZ!Box 的 TCP 端口 `1012`（用于来电监视）和 TCP 端口 `49000`（用于 TR-064 通信）。在设置集成时，需要一次性访问 TCP 端口 `80`。

## 设置

要在您的 FRITZ!Box 上启用来电监视器，请从连接到它的任何电话拨打 **#96\*5\***。如果使用 DECT 电话，该电话不得通过 DECT 中继器连接，而必须直接连接到您的 FRITZ!Box。

{% include integrations/config_flow.md %}

如果您希望 Home Assistant 根据 FRITZ!Box 电话簿将号码解析为姓名，您必须配置正确的前缀。通常，您只需要一个前缀，即您的国家区号，例如德国为 `+49`，法国为 `+33`。请在 [Wikipedia](https://en.wikipedia.org/wiki/List_of_country_calling_codes) 上查找正确的前缀，并在配置页面中添加它。

## 示例

### 在状态变化时发送通知

此示例展示了如何在传感器的状态发生变化时发送通知。无论您接到来电还是拨出电话，都会收到通知。

```yaml
# Example configuration.yaml entry.
automation:
  - alias: "Notify about phone state"
    triggers:
      - trigger: state
        entity_id: sensor.phone
    actions:
      - action: notify.notify
        data:
          title: "Phone"
          message: >-
            {% if is_state("sensor.phone", "idle") %}
              Phone is idle
            {% elif is_state("sensor.phone", "dialing") %}
              Calling {{ state_attr('sensor.phone', 'to_name') }} \({{ state_attr('sensor.phone', 'to') }}\)
            {% elif is_state("sensor.phone", "ringing") %}
              Incoming call from {{ state_attr('sensor.phone', 'from_name') }} \({{ state_attr('sensor.phone', 'from') }}\)
            {% else %}
              Talking to {{ state_attr('sensor.phone', 'with_name') }} \({{ state_attr('sensor.phone', 'with') }}\)
            {% endif %}
```
