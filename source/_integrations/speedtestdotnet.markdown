---
description: 如何在 Home Assistant 中集成 Speedtest.net。
ha_release: 0.13
ha_domain: speedtestdotnet
---

**Speedtest.net** {% term integration %} 使用 [Speedtest.net](https://speedtest.net/) Web 服务来测量网络带宽性能。

{% include integrations/config_flow.md %}

大多数 Speedtest.net 服务器需要出站 TCP 端口 8080 才能正常工作。如果未开放此端口，您可能会遇到明显的延迟，甚至完全无法获得结果。请参阅其[帮助页面](https://www.speedtest.net/help)中的说明。

默认情况下，每小时会运行一次速度测试。您可以使用系统选项禁用轮询，并使用 `update_entity` 动作来自动控制速度测试的频率。

{% include common-tasks/define_custom_polling.md %}

## 配置选项

设置完成后，您可以选择速度测试所使用的服务器。转到 {% my integrations title="**设置** > **设备与服务**" %}，选择 **Speedtest.net** 集成，然后选择齿轮图标 {% icon "mdi:cog-outline" %}（**配置**）。

{% configuration_basic %}
选择测试服务器:
  description: "用于测试的 Speedtest.net 服务器。选择 `*Auto Detect` 可自动选择服务器。默认为 `*Auto Detect`。"
{% endconfiguration_basic %}

## 集成传感器

该集成会添加以下传感器：

sensors:

- Ping 传感器：您的连接的反应时间（单位为毫秒，即发送请求后获得响应的速度）。
- 下载传感器：下载速度（Mbit/s）。
- 上传传感器：上传速度（Mbit/s）。

此集成使用 [speedtest-cli](https://github.com/sivel/speedtest-cli) 从 Speedtest.net 收集网络性能数据。
请注意此集成可能显示的潜在[不一致性](https://github.com/sivel/speedtest-cli#inconsistency)。

## 示例

在本节中，您将找到一些有关如何使用此集成的真实示例。
### 在自动化中用作触发器

```yaml
# Example configuration.yaml entry
automation:
  - alias: Turn On Green Light When Download Speed Is Good
    description: >-
      This automation turns on the Yeelight bulb with a green color when the
      download speed exceeds 10 megabits per second.
      It ensures that the light is an indicator of the health of your
      network connection.
    triggers:
      - trigger: template
        value_template: "{{ states('sensor.speedtest_download') | float >= 10 }}"
    actions:
      - action: light.turn_on
        target:
          entity_id: light.yeelight_bulb
        data:
          rgb_color: [0, 100, 0]

  - alias: Turn On Red Light When Download Speed Is Poor
    description: >-
      This automation turns on the Yeelight bulb with a red color when the
      download speed drops below 10 megabits per second.
      It ensures that the light is an indicator of the health of your
      network connection.
    triggers:
      - trigger: template
        value_template: "{{ states('sensor.speedtest_download') | float < 10 }}"
    actions:
      - action: light.turn_on
        target:
          entity_id: light.yeelight_bulb
        data:
          rgb_color: [255, 0, 0]
```

## 注意事项

- 在 Raspberry Pi 上运行时，最大速度受限于 LAN 适配器。Raspberry Pi 3+ 型号配备千兆 LAN 适配器，支持 [300 Mbit/s 的最大吞吐量](https://www.raspberrypi.org/products/raspberry-pi-3-model-b-plus/)。
- 运行此集成可能会对系统性能产生负面影响，因为它需要相当多的内存。
- 如果频繁运行，此集成可能会消耗大量数据。在带宽受限的连接上应避免频繁更新。
- 速度测试运行时会充分利用您的网络容量。这可能会对使用网络的其他设备（如游戏主机或流媒体盒）产生负面影响。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
