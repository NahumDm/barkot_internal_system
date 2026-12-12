from django.db import migrations, models


def assign_employee_ids(apps, schema_editor):
    EmployeeProfile = apps.get_model("users", "EmployeeProfile")
    database = schema_editor.connection.alias
    employees = (
        EmployeeProfile.objects.using(database).order_by("created_at", "pk").only("pk").iterator()
    )
    batch = []
    for employee_id, employee in enumerate(employees, start=1):
        employee.employee_id = employee_id
        batch.append(employee)
        if len(batch) == 1000:
            EmployeeProfile.objects.using(database).bulk_update(
                batch, ["employee_id"], batch_size=1000
            )
            batch.clear()
    if batch:
        EmployeeProfile.objects.using(database).bulk_update(batch, ["employee_id"], batch_size=1000)


class Migration(migrations.Migration):
    dependencies = [
        ("users", "0003_employeeprofile_employee_id_address_emergency_contact"),
    ]

    operations = [
        migrations.RemoveField(
            model_name="employeeprofile",
            name="employee_id",
        ),
        migrations.AddField(
            model_name="employeeprofile",
            name="employee_id",
            field=models.IntegerField(
                default=None,
                editable=False,
                help_text="Sequential integer assigned in order of registration.",
                null=True,
                unique=True,
                verbose_name="employee ID",
            ),
        ),
        migrations.RunPython(assign_employee_ids),
        migrations.AlterField(
            model_name="employeeprofile",
            name="employee_id",
            field=models.IntegerField(
                default=0,
                editable=False,
                help_text="Sequential integer assigned in order of registration.",
                unique=True,
                verbose_name="employee ID",
            ),
        ),
    ]
