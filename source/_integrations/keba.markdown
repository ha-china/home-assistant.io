---
description: 将 Keba 充电桩与 Home Assistant 配合使用的设置说明。
ha_release: 0.98
ha_domain: keba
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Keba 充电桩**{% term integration %}集成通过 UDP Smart Home Interface（[手册](https://www.ifix-solar.shop/wp-content/uploads/shop/Dokumente/KEBA/KeContact_P20_P30_UDP_ProgrGuide_en.pdf)）将您的 Keba P30/P20 充电桩/BMW Wallbox 集成到您的 Home Assistant 实例中。Keba P40 充电桩暂不支持，因为它们使用不同的协议。获取充电桩数据的间隔设置为 5 秒，与官方移动应用相同。要使用该集成，请根据[安装手册](https://www.keba.com/file/downloads/e-mobility/KeContact_KCP20_30_ih_en.pdf)调整充电桩内的 DIP 开关以启用 UDP Smart Home Interface。

此{% term integration %}集成提供以下平台：

- 二进制传感器：在线状态、插头状态、充电状态和 failsafe 模式状态。
- 锁：授权（类似于使用 RFID 卡）。
- 传感器：用户设置的电流、用户设置的目标电量、充电功率、当前会话的已充电量以及总充电量。
- 动作：授权、取消授权、设置目标电量、设置最大允许电流以及手动更新状态。更多详情请参阅[动作](#list-of-actions)部分。
- 通知：在带有内置 LED 显示屏的充电桩上显示文本。

## 配置

要在您的安装中启用此集成，请至少将以下内容添加到您的{% term "`configuration.yaml`" %}文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
keba:
  host: KEBA_HOST
```

{% configuration %}
keba:
  description: configuration
  required: true
  type: map
  keys:
    host:
      description: Keba 主机。
      required: true
      type: string
    rfid:
      description: 用于授权的 RFID 标签。
      required: false
      type: string
      default: "00845500"
    failsafe:
      description: 在 Home Assistant 启动时启用 failsafe 模式。
      required: false
      type: boolean
      default: false
    failsafe_timeout:
      description: failsafe 模式的超时时间（秒）。允许的值介于 10 秒和 600 秒之间（仅在启用 failsafe 模式时使用此参数）。请确保在此超时时间内定期调用 `keba.set_curr` 动作！
      required: false
      type: integer
      default: 30
    failsafe_fallback:
      description: failsafe 模式的回退电流（A）。允许的值介于 6 安培和 63 安培之间。0 安培将完全禁用正在进行的充电过程（仅在启用 failsafe 模式时使用此参数）。
      required: false
      type: integer
      default: 6
    failsafe_persist:
      description: 将 failsafe 配置保存到 Keba 充电桩的内部 EEPROM。1 表示保存，0 表示仅在充电桩下次重启前保留此配置（仅在启用 failsafe 模式时使用此参数）。
      required: false
      type: integer
      default: 0
    refresh_interval:
      description: 从充电桩获取新数据的刷新间隔。建议使用 5 秒（与官方应用相同）。
      required: false
      type: integer
      default: 5
{% endconfiguration %}

{% include integrations/actions.md %}

{% caution %}
使用这些动作会改变充电桩的状态。请谨慎使用。
{% endcaution %}

## 通知

某些 Keba 充电桩配备了 LED 文本显示屏。通知平台可用于在此显示屏上显示文本。要启用此功能，请将以下内容添加到您的{% term "`configuration.yaml`" %}文件中：

### 配置

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: keba
```

{% configuration %}
name:
  description: 设置可选参数 `name` 可以创建多个通知器。通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: "`notify`"
  type: string
{% endconfiguration %}

### 用法

notify 动作的使用方法[在此描述](/home-assistant/integrations/notify/)。

事件负载中的 `message` 部分会显示在显示屏上。如有需要会进行滚动显示。最多可显示 23 个字符。

可选的 `data` 部分可以包含消息显示时长的设置。`min_time` 是在请求另一条消息时文本显示的最短时间（秒）。`max_time` 是在没有其他请求时显示消息的最长时间。默认情况下，消息最少显示 2 秒，最多显示 10 秒。

```yaml
message: "Welcome home"
data:
  min_time: 4
  max_time: 10
```

## 免责声明

本软件与 Keba 无关联，也未获得 Keba 的认可。
