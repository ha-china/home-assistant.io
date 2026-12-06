{% capture name %}{{ include.name | default: page.title }}{% endcapture %}
{% capture domain %}{{ include.domain | default: page.ha_domain }}{% endcapture %}
{% capture api %}{{ include.api | default: page.api }}{% endcapture %}
{% capture api_link %}{{ include.api_link | default: page.api_link }}{% endcapture %}


### 场景 1：您已有凭据

在这种情况下，您只需启用 API：

1. 转到 Google Cloud 控制台的 [{{ api }}]({{ api_link }}) {% if page.api2 %} 和 [{{ page.api2 }}]({{ page.api2_link }}) {% endif %}。
2. 确认已选择正确的项目，然后选择**启用**。
3. 按照[配置](#configuration)部分中所述的步骤继续操作。
### 场景 2：您尚未设置凭据

在这种情况下，您需要先生成客户端密钥：

{% details "To generate client ID and client secret" %}

本节介绍如何在 Google Cloud 控制台中生成客户端 ID 和客户端密钥。

1. 转到 [Google Cloud 控制台](https://console.cloud.google.com/)。
2. 选择**创建或选择项目**，然后选择**新建项目**，输入项目名称，再选择**创建**。
3. 项目打开后，请确保它已在顶部的控制台工具栏中被选中。如果没有，请选中它。
4. 转到 [{{ api }}]({{ api_link }}) {% if page.api2 %} 和 [{{ page.api2 }}]({{ page.api2_link }}) {% endif %}，然后选择**启用**。
5. 转到 Google Auth Platform 控制台中的[品牌页面](https://console.cloud.google.com/auth/branding)。
6. 如果尚未配置 Google Auth Platform，请选择**开始使用**：
   - 在**应用信息**下，输入应用名称（例如 *Home Assistant*），并在**用户支持电子邮件**处选择您的电子邮件地址。然后选择**下一步**。
   - 在**受众群体**下，选择**外部**，然后选择**下一步**。
   - 在**联系信息**下，输入您的电子邮件地址，然后选择**下一步**。
   - 查阅 Google API Services User Data Policy。如果您同意，请勾选复选框，然后选择**继续**和**创建**。
7. 在左侧边栏中，选择**品牌**：
   - 在**应用网域**下，为**应用主页**、**应用隐私权政策链接**和**应用服务条款链接**输入 `https://home-assistant.io`。
   - 在**已获授权的网域**下，添加 `home-assistant.io`。
8. 在左侧边栏中，选择**受众群体**：
   - 在**发布状态**下，选择**发布应用**。
     > 否则，您的凭据将每 7 天过期一次。
   - 如果您将应用保持在**测试**状态，请在**测试用户**下选择**添加用户**，添加您的 Google 账号电子邮件地址，然后选择**保存**。
9. 在左侧边栏中，选择**客户端**：
   - 选择**创建客户端**。
   - 对于**应用类型**，请选择**Web 应用**，并为客户端指定一个名称（例如 `Home Assistant Client`）。
   - 在**已获授权的重定向 URI**下，添加 `https://my.home-assistant.io/redirect/oauth`,，然后选择**创建**。
     > **注意**：这不是占位符。这是必须使用的 URI。
10. 在随后弹出的对话框中，记下**客户端 ID** 和**客户端密钥**。关闭对话框后，您将_无法_再次获取它们。
   - 记下这些字符串后，选择**确定**以关闭。
   - 恭喜！您现在成为了客户端密钥的守护者。请将它珍藏于您的宝箱之中。在大多数情况下，您的新凭据会在几分钟内生效。不过，Google 表示，在某些情况下，激活可能需要长达五个小时。
{% enddetails %}
