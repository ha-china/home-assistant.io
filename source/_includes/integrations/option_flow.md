{% capture name %}{{ include.name | default: page.title }}{% endcapture %}

## 选项

要为 {{ name }} 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 {% my integrations title="Settings > Devices & services" %}。
2. 如果配置了多个 {{ name }} 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 {% icon "mdi:cog-outline" %}。
   - 如果卡片上没有齿轮图标，则该集成不支持此{% if page.ha_integration_type == 'service' %}服务{% else %}设备{% endif %}的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标]({% if page.ha_integration_type == 'service' %}/images/screenshots/service-options.png{% else %}/images/screenshots/device-options.png{% endif %})

4. 编辑选项，然后选择 **提交** 以保存更改。
