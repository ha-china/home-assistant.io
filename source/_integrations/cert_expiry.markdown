---
description: 在 Home Assistant 中设置 HTTPS (SSL) 证书过期传感器的说明。
ha_release: 0.44
ha_domain: cert_expiry
---

**Certificate Expiry**（证书过期）{% term integration %} 监控已配置主机的 SSL/TLS 证书的过期日期。这对于跟踪证书何时需要续期非常有用，例如，用于您自己的网站或 Home Assistant 的远程访问证书。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "要检查证书的主机名，例如 `home-assistant.io`。不要包含 `https://` 或计算机上文件的路径。"
Port:
  description: "要连接的端口。默认值为 `443`。"
{% endconfiguration_basic %}

## 支持的功能

### 传感器

该集成会为每个已配置的主机创建一个传感器。

- **证书过期**
  - **描述**：主机 SSL/TLS 证书的过期日期和时间。
  - **设备类**：时间戳。状态是一个 UTC 日期时间，而不是天数。Home Assistant 界面可能会将其显示为“X 天后”，但这只是一种显示格式。

该传感器还提供以下属性：

- **`is_valid`**：证书是否已通过验证（`true` 或 `false`）。
- **`error`**：如果证书被视为无效，则为人类可读的错误描述；如果证书有效，则为 `None`。

{% tip %}
要在模板或自动化中计算证书到期前的天数，请使用 `as_datetime()` 转换状态并减去 `now()`。例如：

{% raw %}

```yaml
value_template: >
  {{
    (as_datetime(states('sensor.cert_expiry_timestamp_example_com'))
    - now()).days
  }}
```

{% endraw %}
{% endtip %}

## 数据更新

该集成每 12 小时{% term polling "polling 轮询" %}一次证书。要触发立即检查，请使用 [`homeassistant.update_entity` 动作](/home-assistant/integrations/homeassistant/#action-update-entity)。

## 已知限制

该集成在读取证书过期日期之前会先验证服务器的证书。自签名证书和由私有证书颁发机构颁发的证书无法使用，除非 Home Assistant 信任它们。该集成没有禁用证书验证或配置自定义证书颁发机构的选项。

如果证书验证失败，您仍然可以完成集成的设置。传感器状态为 `unknown`，`is_valid` 属性为 `false`，`error` 属性描述验证失败的原因。

该集成仅提供证书过期日期。它不提供签发日期、证书有效期、续期窗口或任何 ACME 相关信息。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
