function exportToPowerBI() {

    // ============================
    // DADOS COMPLETOS
    // ============================

    const resumoGeral = [
        {
            Infra_Diario: 19,
            Infra_Semanal: 85,
            Infra_Mes: 416,
            Conformidade_Percentual: 100,
            Status_Conformidade: "Controlado"
        }
    ];

    const infraAnualEPI = [
        { Mes: "Janeiro", Capacete: 200, Oculos: 210, Total: 420 },
        { Mes: "Fevereiro", Capacete: 220, Oculos: 170, Total: 400 },
        { Mes: "Março", Capacete: 210, Oculos: 190, Total: 410 }
    ];

    const registroDiario = [
        { Data: "21/03/2026", Nome_Aluno: "Ian Costa", EPI: "Capacete", Horario: "01:05" },
        { Data: "21/03/2026", Nome_Aluno: "Gideao", EPI: "Capacete", Horario: "01:40" },
        { Data: "21/03/2026", Nome_Aluno: "Pirra", EPI: "Capacete", Horario: "03:31" }
    ];

    const epiMenosUsado = [
        { EPI: "Capacete", Quantidade_Total: 50 },
        { EPI: "Oculos", Quantidade_Total: 50 }
    ];

    const alunosInfra = [
        { Nome_Aluno: "Ian Costa", Total_Infracoes: 5 },
        { Nome_Aluno: "Gideao", Total_Infracoes: 3 },
        { Nome_Aluno: "Pirra", Total_Infracoes: 7 }
    ];

    // ======================================================
    // 1️⃣ GERAR EXCEL COMPLETO
    // ======================================================

    if (typeof XLSX !== "undefined") {

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            XLSX.utils.json_to_sheet(resumoGeral),
            "Resumo_Geral"
        );

        XLSX.utils.book_append_sheet(
            workbook,
            XLSX.utils.json_to_sheet(infraAnualEPI),
            "Infra_Anual_EPI"
        );

        XLSX.utils.book_append_sheet(
            workbook,
            XLSX.utils.json_to_sheet(registroDiario),
            "Registro_Diario"
        );

        XLSX.utils.book_append_sheet(
            workbook,
            XLSX.utils.json_to_sheet(epiMenosUsado),
            "EPI_Menos_Usado"
        );

        XLSX.utils.book_append_sheet(
            workbook,
            XLSX.utils.json_to_sheet(alunosInfra),
            "Alunos_Infra"
        );

        XLSX.writeFile(workbook, "Dashboard_EPI_Completo.xlsx");
    }

    // ======================================================
    // GERAR PDF (VERSÃO CORRIGIDA)
    // ======================================================

    if (window.jspdf) {

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.setFontSize(18);
        doc.text("Relatório Completo - Dashboard EPI", 14, 20);

        doc.autoTable({
            startY: 30,
            head: [["Infra_Diario", "Infra_Semanal", "Infra_Mes", "Conformidade", "Status"]],
            body: [
                [19, 85, 416, 100, "Controlado"]
            ],
            theme: "grid"
        });

        doc.save("Dashboard_EPI_Completo.pdf");

    } else {
        console.error("jsPDF não carregado.");
    }

}