---
description: 关于如何在 Home Assistant 中集成 ThinkingCleaner 的说明。
ha_release: 0.18
ha_domain: thinkingcleaner
---

Home Assistant 目前支持以下设备类型：

- [传感器](#sensor)
- [开关](#switch)

## 传感器

`thinkingcleaner` 传感器平台仅显示有关您的 [Thinking Cleaner（存档网站）](https://web.archive.org/web/20220802042114/https://www.thinkingcleaner.com/) 附加组件（add-on）的信息。

要在您的安装中启用此传感器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
sensor:
  - platform: thinkingcleaner
```

{% configuration %}
host:
  description: Thinking Cleaner 设备的 IP 地址
  required: false
  type: string
{% endconfiguration %}


这将自动为网络中的每台 Thinking Cleaner 添加传感器。

## 开关

`thinkingcleaner` 开关平台允许您控制您的 [Thinking Cleaner（存档网站）](https://web.archive.org/web/20220802042114/https://www.thinkingcleaner.com/) 附加组件（add-on）。

要在您的安装中启用此开关，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
switch:
  - platform: thinkingcleaner
```

{% configuration %}
host:
  description: Thinking Cleaner 设备的 IP 地址
  required: false
  type: string
{% endconfiguration %}


这将自动为网络中的每台 Thinking Cleaner 添加开关。

## 使用静态 IP 的 Roomba 配置示例

如果您的 `thinkingcleaner` 设备具有静态 IP 地址，您也可以通过 host 参数将其提供给传感器和开关。这是可选的，并且会禁用自动查找功能。

```yaml
sensor:
  - platform: thinkingcleaner
    host: 10.0.0.55
switch:
  - platform: thinkingcleaner
    host: 10.0.0.55
```
