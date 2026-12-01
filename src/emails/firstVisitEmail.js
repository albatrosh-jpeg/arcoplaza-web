const escapeHtml = (value = '') => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')

const renderMessage = (message = '') => String(message ?? '')
  .split(/\n\s*\n/)
  .map((paragraph) => paragraph.trim())
  .filter(Boolean)
  .map((paragraph) => `
    <p style="margin:0 0 16px 0;font-size:16px;line-height:1.68;color:#556274;">
      ${escapeHtml(paragraph).replace(/\n/g, '<br>')}
    </p>
  `)
  .join('')

export const firstVisitEmail = ({
  clientName,
  marketPrice,
  marketComment,
  customMessage
}) => {
  const safeName = escapeHtml(clientName || 'Álvaro del Arco')
  const safePrice = escapeHtml(marketPrice || '--')
  const safeMarketComment = escapeHtml(marketComment || '')
  const messageHtml = renderMessage(customMessage)

  return `
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="x-apple-disable-message-reformatting">
  <title>Gracias por recibirnos · Arcoplaza Asesores</title>
  <style type="text/css">
    body, table, td, p, a { -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
    table, td { mso-table-lspace:0pt; mso-table-rspace:0pt; }
    table { border-collapse:collapse !important; }
    img { -ms-interpolation-mode:bicubic; border:0; outline:none; text-decoration:none; }
    @media only screen and (max-width:680px) {
      .email-shell { width:100% !important; max-width:100% !important; }
      .email-column { display:block !important; width:100% !important; max-width:100% !important; }
      .email-main-cell { border-right:0 !important; border-bottom:1px solid #ECE7DD !important; }
      .email-main-inner, .email-aside-inner { padding:24px !important; }
      .email-title { font-size:34px !important; }
      .email-side-title { font-size:22px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background:#FCFBF8;font-family:Arial,Helvetica,sans-serif;color:#3E4B5B;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background:#FCFBF8;">
    <tr>
      <td align="center" style="padding:24px 12px;">
        <table role="presentation" class="email-shell" width="700" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:700px;background:#FFFFFF;border:1px solid #ECE7DD;border-radius:16px;overflow:hidden;">
          <!-- Cabecera -->
          <tr>
            <td style="padding:16px 24px;border-bottom:1px solid #ECE7DD;background:#FFFFFF;">
              <a href="https://www.arcoplazaasesores.com/" target="_blank" style="display:inline-block;text-decoration:none;">
                <img src="https://www.arcoplazaasesores.com/logo-arcoplaza.png" width="112" alt="Arcoplaza Asesores" style="display:block;width:112px;height:auto;">
              </a>
            </td>
          </tr>

          <!-- Cuerpo principal y panel lateral: columnas iguales a la vista previa -->
          <tr>
            <td style="padding:0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;">
                <tr>
                  <!-- Columna de mensaje -->
                  <td class="email-column email-main-cell" width="65%" valign="top" style="width:65%;border-right:1px solid #ECE7DD;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td class="email-main-inner" style="padding:24px;">
                          <h1 class="email-title" style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:36px;line-height:1.04;font-weight:500;letter-spacing:-1px;color:#18375D;">
                            Gracias por recibirnos
                          </h1>

                          <div style="padding-top:24px;">
                            <p style="margin:0 0 16px 0;font-size:16px;line-height:1.68;color:#556274;">Hola ${safeName},</p>
                            ${messageHtml}
                          </div>

                          <!-- Observatorio Arcoplaza -->
                          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;background:#F8F6F1;border:1px solid #ECE7DD;border-radius:16px;">
                            <tr>
                              <td style="padding:18px;">
                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                  <tr>
                                    <td width="42" valign="top" style="width:42px;padding-right:12px;">
                                      <table role="presentation" width="34" height="34" cellpadding="0" cellspacing="0" border="0" style="width:34px;height:34px;background:#FFFFFF;border-radius:17px;">
                                        <tr><td align="center" valign="middle" style="font-size:17px;line-height:34px;color:#367E45;">▤</td></tr>
                                      </table>
                                    </td>
                                    <td valign="top">
                                      <h2 style="margin:0;font-size:17px;line-height:1.25;font-weight:700;color:#18375D;">Observatorio Arcoplaza</h2>
                                      <p style="margin:10px 0 0 0;font-size:14px;line-height:1.72;color:#556274;">
                                        Analizamos con frecuencia cuestiones relacionadas con contratos energéticos, facturas, potencia contratada y funcionamiento del mercado eléctrico. Si te interesa comprender mejor cómo funciona tu suministro, encontrarás artículos escritos en un lenguaje claro y accesible.
                                      </p>
                                      <p style="margin:12px 0 0 0;font-size:14px;line-height:1.5;">
                                        <a href="https://www.arcoplazaasesores.com/blog" target="_blank" style="color:#367E45;font-weight:700;text-decoration:none;">Visitar el Observatorio →</a>
                                      </p>
                                    </td>
                                  </tr>
                                </table>
                              </td>
                            </tr>
                          </table>

                          <!-- Firmas -->
                          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:22px;border-top:1px solid #ECE7DD;">
                            <tr>
                              <td style="padding-top:18px;">
                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                  <tr>
                                    <td width="50%" valign="top" style="width:50%;padding-right:10px;">
                                      <div style="font-family:'Segoe Script','Brush Script MT',cursive;font-size:24px;line-height:1.15;color:#18375D;">Álvaro del Arco</div>
                                      <p style="margin:8px 0 0 0;font-size:14px;line-height:1.45;font-weight:700;color:#18375D;">Álvaro del Arco</p>
                                      <p style="margin:0;font-size:14px;line-height:1.45;color:#556274;">Socio fundador</p>
                                    </td>
                                    <td width="50%" valign="top" style="width:50%;padding-left:10px;">
                                      <div style="font-family:'Segoe Script','Brush Script MT',cursive;font-size:24px;line-height:1.15;color:#18375D;">Enrique Plaza</div>
                                      <p style="margin:8px 0 0 0;font-size:14px;line-height:1.45;font-weight:700;color:#18375D;">Enrique Plaza</p>
                                      <p style="margin:0;font-size:14px;line-height:1.45;color:#556274;">Socio fundador</p>
                                    </td>
                                  </tr>
                                </table>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>

                  <!-- Columna lateral -->
                  <td class="email-column" width="35%" valign="top" style="width:35%;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td class="email-aside-inner" style="padding:24px 20px;">
                          <h2 class="email-side-title" style="margin:0;font-size:24px;line-height:1.15;font-weight:700;color:#18375D;">Dónde solemos encontrar ahorro</h2>

                          <!-- Tarjeta 1 -->
                          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:14px;background:#FCFBF8;border:1px solid #ECE7DD;border-radius:12px;">
                            <tr>
                              <td style="padding:16px;">
                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
                                  <td width="44" valign="top" style="width:44px;padding-right:12px;">
                                    <table role="presentation" width="44" height="44" cellpadding="0" cellspacing="0" border="0" style="width:44px;height:44px;background:#EAF6E7;border-radius:22px;"><tr><td align="center" valign="middle" style="font-size:17px;color:#5BA449;">▤</td></tr></table>
                                  </td>
                                  <td valign="top">
                                    <p style="margin:0;font-size:14px;line-height:1.35;font-weight:700;color:#18375D;">Contratos renovados automáticamente</p>
                                    <p style="margin:5px 0 0 0;font-size:13px;line-height:1.5;color:#556274;">Muchas empresas mantienen precios firmados cuando el mercado energético estaba más alto.</p>
                                  </td>
                                </tr></table>
                              </td>
                            </tr>
                          </table>

                          <!-- Tarjeta 2 -->
                          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:10px;background:#FCFBF8;border:1px solid #ECE7DD;border-radius:12px;">
                            <tr>
                              <td style="padding:16px;">
                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
                                  <td width="44" valign="top" style="width:44px;padding-right:12px;">
                                    <table role="presentation" width="44" height="44" cellpadding="0" cellspacing="0" border="0" style="width:44px;height:44px;background:#EAF6E7;border-radius:22px;"><tr><td align="center" valign="middle" style="font-size:17px;color:#5BA449;">▥</td></tr></table>
                                  </td>
                                  <td valign="top">
                                    <p style="margin:0;font-size:14px;line-height:1.35;font-weight:700;color:#18375D;">Condiciones poco competitivas</p>
                                    <p style="margin:5px 0 0 0;font-size:13px;line-height:1.5;color:#556274;">Tarifas y márgenes que incrementan el coste final sin resultar evidentes.</p>
                                  </td>
                                </tr></table>
                              </td>
                            </tr>
                          </table>

                          <!-- Tarjeta 3 -->
                          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:10px;background:#FCFBF8;border:1px solid #ECE7DD;border-radius:12px;">
                            <tr>
                              <td style="padding:16px;">
                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
                                  <td width="44" valign="top" style="width:44px;padding-right:12px;">
                                    <table role="presentation" width="44" height="44" cellpadding="0" cellspacing="0" border="0" style="width:44px;height:44px;background:#EAF6E7;border-radius:22px;"><tr><td align="center" valign="middle" style="font-size:15px;color:#5BA449;">ϟ</td></tr></table>
                                  </td>
                                  <td valign="top">
                                    <p style="margin:0;font-size:14px;line-height:1.35;font-weight:700;color:#18375D;">Potencias mal ajustadas</p>
                                    <p style="margin:5px 0 0 0;font-size:13px;line-height:1.5;color:#556274;">Sobrecostes recurrentes por configuraciones alejadas del consumo real.</p>
                                  </td>
                                </tr></table>
                              </td>
                            </tr>
                          </table>

                          <!-- Llamada a la acción -->
                          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px;background:#F7FBF4;border:1px solid #DDEBD7;border-radius:14px;">
                            <tr>
                              <td align="center" style="padding:18px 12px;">
                                <h3 style="margin:0;font-size:21px;line-height:1.2;font-weight:700;color:#18375D;">¿Revisamos vuestro contrato energético?</h3>
                                <p style="margin:10px 0 0 0;font-size:14px;line-height:1.5;color:#556274;">Podemos revisar condiciones, potencias y precios actuales para detectar posibles sobrecostes.</p>
                                <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:14px auto 0 auto;"><tr>
                                  <td align="center" bgcolor="#18375D" style="border-radius:8px;">
                                    <a href="https://www.arcoplazaasesores.com/" target="_blank" style="display:inline-block;padding:12px 18px;font-size:14px;line-height:1.35;font-weight:700;color:#FFFFFF;text-decoration:none;">Solicitar revisión energética</a>
                                  </td>
                                </tr></table>
                                <p style="margin:12px 0 0 0;font-size:14px;line-height:1.4;"><a href="https://www.arcoplazaasesores.com/mercado" target="_blank" style="color:#367E45;text-decoration:none;font-weight:700;">Ver análisis de mercado →</a></p>
                              </td>
                            </tr>
                          </table>

                          <!-- Mercado eléctrico: gráfico HTML, no SVG externo -->
                          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px;background:#FCFBF8;border:1px solid #ECE7DD;border-radius:14px;">
                            <tr>
                              <td align="center" style="padding:18px 16px;">
                                <p style="margin:0 0 12px 0;font-size:11px;line-height:1.4;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#367E45;">Mercado eléctrico ibérico</p>
                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
                                  <td valign="middle" style="font-size:14px;line-height:1.5;color:#3E4B5B;padding-right:6px;">
                                    <span style="color:#6BCB5B;font-size:14px;">●</span> ${safeMarketComment}
                                  </td>
                                  <td width="112" align="center" valign="middle" style="width:112px;">
                                    <table role="presentation" width="112" height="112" cellpadding="0" cellspacing="0" border="0" style="width:112px;height:112px;background:#FFFFFF;border:5px solid #5BA449;border-radius:56px;">
                                      <tr><td align="center" valign="middle" style="text-align:center;">
                                        <p style="margin:0;font-size:25px;line-height:1.05;font-weight:700;color:#18375D;">${safePrice}</p>
                                        <p style="margin:3px 0 0 0;font-size:13px;line-height:1.2;color:#556274;">€/MWh</p>
                                      </td></tr>
                                    </table>
                                  </td>
                                </tr></table>
                                <p style="margin:12px 0 0 0;font-size:12px;line-height:1.4;color:#7C8795;">Referencia semanal OMIP</p>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `
}
