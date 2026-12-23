const d = {
 dashboard:["Dashboard","لوحة التحكم"], invoices:["Invoices","الفواتير"], clients:["Clients","العملاء"], payments:["Payments","المدفوعات"], settings:["Settings","الإعدادات"],
 create:["Create invoice","إنشاء فاتورة"], total:["Total invoiced","إجمالي الفواتير"], paid:["Paid","مدفوعة"], outstanding:["Outstanding","المستحق"], recent:["Recent invoices","أحدث الفواتير"],
 draft:["Draft","مسودة"], sent:["Sent","مرسلة"], partial:["Partially paid","مدفوعة جزئياً"], overdue:["Overdue","متأخرة"], all:["All","الكل"],
 business:["Your business name","اسم نشاطك"], email:["Email","البريد الإلكتروني"], client:["Client name","اسم العميل"], clientEmail:["Client email","بريد العميل"],
 number:["Invoice number","رقم الفاتورة"], issue:["Issue date","تاريخ الإصدار"], due:["Due date","تاريخ الاستحقاق"], currency:["Currency","العملة"],
 items:["Line items","بنود الفاتورة"], desc:["Description","الوصف"], qty:["Quantity","الكمية"], price:["Unit price","سعر الوحدة"], line:["Line total","إجمالي البند"], add:["Add item","إضافة بند"], remove:["Remove","حذف"],
 discount:["Discount %","الخصم %"], tax:["Tax %","الضريبة %"], deposit:["Deposit %","العربون %"], depositDue:["Deposit due","العربون المطلوب"],
 subtotal:["Subtotal","المجموع الفرعي"], grand:["Total","الإجمالي"], saveDraft:["Save draft","حفظ كمسودة"], save:["Create and preview","إنشاء ومعاينة"],
 billTo:["Bill to","فاتورة إلى"], amountPaid:["Amount paid","المبلغ المدفوع"], remaining:["Remaining balance","المبلغ المتبقي"],
 print:["Print","طباعة"], pdf:["Export PDF","تصدير PDF"], pdfSoon:["PDF export is not built yet. Use Print for now.","تصدير PDF غير جاهز بعد. استخدم الطباعة حالياً."],
 markSent:["Mark as sent","تعليم كمرسلة"], record:["Record payment","تسجيل دفعة"], amount:["Amount","المبلغ"], date:["Date","التاريخ"], history:["Payment history","سجل الدفعات"],
 noPay:["No payments yet.","لا توجد دفعات بعد."], empty:["No invoices here. Create one to get started.","لا توجد فواتير هنا. أنشئ فاتورة للبدء."], back:["Back to invoices","العودة للفواتير"],
 demo:["Demo data. Changes are lost when you reload.","بيانات تجريبية. تضيع التغييرات عند إعادة التحميل."],
 eReq:["Enter business name, client name and invoice number.","أدخل اسم النشاط واسم العميل ورقم الفاتورة."], eNum:["This invoice number is already used.","رقم الفاتورة مستخدم مسبقاً."],
 eDate:["Due date must be on or after the issue date.","يجب ألا يسبق الاستحقاق تاريخ الإصدار."], eItem:["Each item needs a description, quantity above 0 and a price of 0 or more.","لكل بند وصف وكمية أكبر من 0 وسعر لا يقل عن 0."],
 ePct:["Percentages must be between 0 and 100.","يجب أن تكون النسب بين 0 و100."], eEmail:["Enter a valid email or leave it empty.","أدخل بريداً صحيحاً أو اتركه فارغاً."],
 ePay:["Enter a date and an amount above 0, up to the remaining balance.","أدخل التاريخ ومبلغاً أكبر من 0 ولا يتجاوز المتبقي."],
} satisfies Record<string,[string,string]>;
export type Lang = "en"|"ar";
export type Key = keyof typeof d;
export const translate = (l: Lang) => (k: Key) => d[k][l === "en" ? 0 : 1];
