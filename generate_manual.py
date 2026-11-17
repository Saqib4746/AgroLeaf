import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        
        # Header & Footer on all pages
        self.setFont("Helvetica-Bold", 8)
        self.setFillColor(colors.HexColor("#166534"))
        self.drawString(54, 755, "AgroLeaf AI — User Manual & Field Operation Guide")
        
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#64748b"))
        self.drawRightString(558, 755, "Developed by NanStack (www.nanstack.tech)")
        
        self.setStrokeColor(colors.HexColor("#cbd5e1"))
        self.setLineWidth(0.6)
        self.line(54, 747, 558, 747)
        
        # Footer
        self.line(54, 42, 558, 42)
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#64748b"))
        self.drawString(54, 30, "AgroLeaf AI • Plain Language Farm & Crop Care Guide • www.nanstack.tech")
        page_text = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(558, 30, page_text)
            
        self.restoreState()


def create_user_manual():
    output_dir = os.path.join(os.path.dirname(__file__), "output")
    os.makedirs(output_dir, exist_ok=True)
    pdf_path = os.path.join(output_dir, "AgroLeaf_User_Manual.pdf")

    # Document setup: Letter size with 54pt (0.75 in) margins
    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=50,
        bottomMargin=48
    )

    styles = getSampleStyleSheet()
    
    # Custom Palette
    primary_color = colors.HexColor("#15803d")      # Forest Green
    dark_navy = colors.HexColor("#001833")          # NanStack Navy
    azure_blue = colors.HexColor("#0077b6")         # NanStack Azure
    charcoal = colors.HexColor("#0f172a")
    text_muted = colors.HexColor("#475569")
    bg_light = colors.HexColor("#f8fafc")
    border_color = colors.HexColor("#e2e8f0")
    amber_box = colors.HexColor("#fef3c7")
    amber_border = colors.HexColor("#f59e0b")
    green_box = colors.HexColor("#ecfdf5")
    green_border = colors.HexColor("#10b981")

    # Typography styles
    styles.add(ParagraphStyle(
        'CoverTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=22,
        leading=26,
        textColor=dark_navy,
        spaceAfter=4
    ))

    styles.add(ParagraphStyle(
        'CoverSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=11.5,
        leading=15,
        textColor=azure_blue,
        spaceAfter=10
    ))

    styles.add(ParagraphStyle(
        'SectionHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=13,
        leading=17,
        textColor=primary_color,
        spaceBefore=12,
        spaceAfter=5,
        keepWithNext=True
    ))

    styles.add(ParagraphStyle(
        'SubSectionHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10.5,
        leading=14,
        textColor=dark_navy,
        spaceBefore=7,
        spaceAfter=3,
        keepWithNext=True
    ))

    styles.add(ParagraphStyle(
        'ManualBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.8,
        leading=12.5,
        textColor=charcoal,
        spaceAfter=4
    ))

    styles.add(ParagraphStyle(
        'ManualBullet',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.6,
        leading=12.2,
        textColor=charcoal,
        leftIndent=14,
        firstLineIndent=-9,
        spaceAfter=2.5
    ))

    styles.add(ParagraphStyle(
        'BoxText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=charcoal
    ))

    styles.add(ParagraphStyle(
        'BoxTextBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=12.5,
        textColor=dark_navy
    ))

    styles.add(ParagraphStyle(
        'TableHead',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11,
        textColor=colors.white
    ))

    styles.add(ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.2,
        leading=10.8,
        textColor=charcoal
    ))

    story = []

    # =========================================================================
    # HEADER BANNER & INTRO
    # =========================================================================
    story.append(Table(
        [[Paragraph("<b>AGROLEAF AI • OFFICIAL FIELD & USER GUIDE</b>", ParagraphStyle('TopBadge', fontName='Helvetica-Bold', fontSize=8.5, textColor=colors.white))]],
        colWidths=[504],
        style=TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), primary_color),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
            ('TOPPADDING', (0, 0), (-1, -1), 3),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
        ])
    ))
    story.append(Spacer(1, 8))

    story.append(Paragraph("AgroLeaf AI — User Guide & Manual", styles['CoverTitle']))
    story.append(Paragraph("Smart Plant Disease Diagnosis, Crop Care & Field Management for Non-Technical Users", styles['CoverSubtitle']))
    
    # Meta / Info Table
    meta_table = Table(
        [
            [
                Paragraph("<b>Developer & Engineering:</b> NanStack (<font color='#0077b6'><u>www.nanstack.tech</u></font>)<br/><b>Supported Crops:</b> Tomato, Potato, Corn (Maize)", styles['BoxText']),
                Paragraph("<b>Designed For:</b> Farmers, Gardeners, Agricultural Scouts, Students<br/><b>Core Engine:</b> Browser WebAssembly On-Device AI", styles['BoxText'])
            ]
        ],
        colWidths=[250, 254],
        style=TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), bg_light),
            ('BOX', (0, 0), (-1, -1), 1, border_color),
            ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
            ('TOPPADDING', (0, 0), (-1, -1), 6),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
            ('LEFTPADDING', (0, 0), (-1, -1), 8),
            ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ])
    )
    story.append(meta_table)
    story.append(Spacer(1, 8))

    # Intro Callout
    intro_box = Table(
        [[
            Paragraph(
                "<b>Welcome to AgroLeaf AI!</b> This application is your smart digital crop doctor. "
                "Whenever your plant leaves show strange brown spots, yellowing, curled edges, or white powdery coatings, "
                "AgroLeaf helps you diagnose the problem in seconds using just a phone camera or photo. "
                "You receive immediate, actionable treatment steps (organic remedies, approved treatments, "
                "and farm hygiene practices) explained in simple, everyday language without complex scientific confusion.",
                styles['BoxText']
            )
        ]],
        colWidths=[504],
        style=TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), green_box),
            ('BOX', (0, 0), (-1, -1), 1, green_border),
            ('TOPPADDING', (0, 0), (-1, -1), 6),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
            ('LEFTPADDING', (0, 0), (-1, -1), 10),
            ('RIGHTPADDING', (0, 0), (-1, -1), 10),
        ])
    )
    story.append(intro_box)
    story.append(Spacer(1, 8))

    # =========================================================================
    # SECTION 1: QUICK START (HOW IT WORKS IN 3 STEPS)
    # =========================================================================
    story.append(Paragraph("1. Quick Start: How AgroLeaf Works", styles['SectionHeader']))
    story.append(HRFlowable(width="100%", thickness=0.8, color=primary_color, spaceAfter=6))
    
    quick_steps = [
        [
            Paragraph("<b>Step 1: Take a Leaf Photo</b><br/>Snap a close-up photo of a sick plant leaf using your phone or choose an image from your device gallery.", styles['BoxText']),
            Paragraph("<b>Step 2: Instant Diagnosis</b><br/>The system scans the leaf patterns instantly right inside your browser. No app store downloads needed.", styles['BoxText']),
            Paragraph("<b>Step 3: Save Your Harvest</b><br/>Follow clear, step-by-step care steps: organic remedies, watering tips, and seasonal prevention rules.", styles['BoxText'])
        ]
    ]
    t_quick = Table(quick_steps, colWidths=[164, 170, 170])
    t_quick.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), bg_light),
        ('BOX', (0, 0), (-1, -1), 1, border_color),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, border_color),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
    ]))
    story.append(t_quick)
    story.append(Spacer(1, 8))

    # =========================================================================
    # SECTION 2: NAVIGATION & SITE LAYOUT
    # =========================================================================
    story.append(Paragraph("2. Navigating the AgroLeaf Website", styles['SectionHeader']))
    story.append(HRFlowable(width="100%", thickness=0.8, color=primary_color, spaceAfter=6))
    story.append(Paragraph(
        "The website is built to be fast and responsive on mobile phones, tablets, and computers. "
        "Here is what each section in the navigation bar does:", styles['ManualBody']
    ))

    nav_data = [
        [Paragraph("Navbar Section", styles['TableHead']), Paragraph("Purpose & What You Can Do", styles['TableHead'])],
        [
            Paragraph("<b>NanStack Logo</b>", styles['TableCell']),
            Paragraph("Top left clickable logo. Clicking this logo returns you to the Home page anytime.", styles['TableCell'])
        ],
        [
            Paragraph("<b>📷 Leaf Scanner</b>", styles['TableCell']),
            Paragraph("The core diagnostic workspace. Upload leaf photos, use your camera, or run 1-click sample tests.", styles['TableCell'])
        ],
        [
            Paragraph("<b>📖 Health Library</b>", styles['TableCell']),
            Paragraph("Searchable encyclopedia of all 17 plant diseases and healthy foliage types for Corn, Potato, and Tomato.", styles['TableCell'])
        ],
        [
            Paragraph("<b>📋 Field Assessment</b>", styles['TableCell']),
            Paragraph("Structured farm survey tool. Log crop growth stages, pest insects, and canopy damage to get a field action plan.", styles['TableCell'])
        ],
        [
            Paragraph("<b>🕒 Scan History</b>", styles['TableCell']),
            Paragraph("Your personal logbook of past scans. View past diagnoses, review care instructions, or print PDF reports.", styles['TableCell'])
        ],
        [
            Paragraph("<b>📊 Benchmarks</b>", styles['TableCell']),
            Paragraph("Academic evaluation data demonstrating 92.3% diagnostic accuracy on field benchmark datasets.", styles['TableCell'])
        ],
    ]
    t_nav = Table(nav_data, colWidths=[120, 384])
    t_nav.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), dark_navy),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, bg_light]),
        ('GRID', (0, 0), (-1, -1), 0.5, border_color),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('LEFTPADDING', (0, 0), (-1, -1), 7),
        ('RIGHTPADDING', (0, 0), (-1, -1), 7),
    ]))
    story.append(t_nav)
    story.append(Spacer(1, 6))

    # Smart Auto-Hide Tip
    story.append(Table(
        [[
            Paragraph(
                "<b>💡 Smart Auto-Hiding Navbar:</b> "
                "On mobile phones, when you scroll down to read treatment instructions, the top bar smoothly hides to give you full screen space. "
                "When you scroll up slightly, the navigation bar immediately slides back in so you can navigate without friction.",
                styles['BoxText']
            )
        ]],
        colWidths=[504],
        style=TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), bg_light),
            ('BOX', (0, 0), (-1, -1), 1, azure_blue),
            ('TOPPADDING', (0, 0), (-1, -1), 5),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
            ('LEFTPADDING', (0, 0), (-1, -1), 8),
            ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ])
    ))
    story.append(Spacer(1, 10))

    # =========================================================================
    # SECTION 3: THE LEAF SCANNER (DETAILED STEP-BY-STEP)
    # =========================================================================
    story.append(Paragraph("3. Using the Leaf Scanner (Step-by-Step)", styles['SectionHeader']))
    story.append(HRFlowable(width="100%", thickness=0.8, color=primary_color, spaceAfter=6))
    
    story.append(Paragraph("<b>A. Providing a Leaf Photo:</b>", styles['SubSectionHeader']))
    story.append(Paragraph("You have three easy ways to test a plant leaf:", styles['ManualBody']))
    story.append(Paragraph("• <b>Take Photo Button:</b> Opens your device camera. Hold your camera steady and tap capture.", styles['ManualBullet']))
    story.append(Paragraph("• <b>Choose File Button:</b> Select any JPG, PNG, or WebP photo saved on your phone or computer.", styles['ManualBullet']))
    story.append(Paragraph("• <b>Drag and Drop:</b> On desktop or laptop, drag an image directly into the large dashed box.", styles['ManualBullet']))
    story.append(Spacer(1, 4))

    # Photography Tips Box
    photo_tips = [
        [
            Paragraph("<b>📸 Photography Tips for 100% Accurate Diagnosis</b>", styles['BoxTextBold'])
        ],
        [
            Paragraph(
                "1. <b>Get Close:</b> Ensure the leaf fills at least 70% of your camera frame.<br/>"
                "2. <b>Natural Daylight:</b> Take photos during daytime. Avoid harsh camera flashes or dark shadows.<br/>"
                "3. <b>Focus on the Marks:</b> Center the camera on visible spots, holes, wilting, or discolorations.<br/>"
                "4. <b>Clean Background:</b> Avoid holding the leaf with fingers covering the center; avoid cluttered soil backgrounds.",
                styles['BoxText']
            )
        ]
    ]
    t_photo = Table(photo_tips, colWidths=[504])
    t_photo.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), amber_box),
        ('BOX', (0, 0), (-1, -1), 1, amber_border),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(t_photo)
    story.append(Spacer(1, 6))

    story.append(Paragraph("<b>B. Testing Without a Photo (Quick Sample Testing):</b>", styles['SubSectionHeader']))
    story.append(Paragraph(
        "Don't have a sick plant right now? AgroLeaf includes <b>11 authentic field leaf samples</b> directly in the app "
        "so anyone can test the system immediately with zero setup:", styles['ManualBody']
    ))
    story.append(Paragraph("• <b>⚡ Quick Sample Test Button:</b> Tap this prominent button at the top of the sample box. The system automatically picks a real field sample at random and diagnoses it immediately!", styles['ManualBullet']))
    story.append(Paragraph("• <b>Category Tabs (All, Corn, Potato, Tomato):</b> Tap any crop pill to view only leaves from that plant family.", styles['ManualBullet']))
    story.append(Paragraph("• <b>Compact 3-Card View & 'See More':</b> On mobile screens, AgroLeaf displays 3 clean cards initially. Tap <b>'See More Leaf Samples'</b> to view all available specimens without cluttering your screen.", styles['ManualBullet']))
    story.append(Paragraph("• <b>Direct Card Tap:</b> Tap any leaf photograph card (e.g. Potato Early Blight, Corn Rust, Healthy Tomato) to immediately diagnose that specific specimen.", styles['ManualBullet']))
    story.append(Spacer(1, 4))

    story.append(Paragraph("<b>C. Target Crop Selector (Crucial for Potato & Tomato Farmers):</b>", styles['SubSectionHeader']))
    story.append(Paragraph(
        "Above the scanner, you will see four crop buttons: <b>🌱 All Crops</b>, <b>🥔 Potato</b>, <b>🍅 Tomato</b>, and <b>🌽 Corn</b>.<br/>"
        "<b>Why this matters:</b> Potato and Tomato belong to the same botanical family (<i>Solanaceae</i>). Both crops get attacked by identical fungal blights (<i>Alternaria solani</i> and <i>Phytophthora infestans</i>) that produce identical brown target rings. "
        "If you know your crop is a potato, selecting <b>🥔 Potato</b> locks the context, preventing cross-crop confusion and giving you 100% accurate potato-specific care guidance.",
        styles['ManualBody']
    ))
    story.append(Spacer(1, 10))

    # =========================================================================
    # SECTION 4: UNDERSTANDING DIAGNOSIS & ACTIONABLE CARE
    # =========================================================================
    story.append(Paragraph("4. Understanding Your Diagnosis & Care Plan", styles['SectionHeader']))
    story.append(HRFlowable(width="100%", thickness=0.8, color=primary_color, spaceAfter=6))
    story.append(Paragraph(
        "Once a leaf is analyzed, AgroLeaf presents a clear, non-technical diagnostic report divided into practical sections:", styles['ManualBody']
    ))

    result_elements = [
        [Paragraph("Report Element", styles['TableHead']), Paragraph("What It Means & How to Use It", styles['TableHead'])],
        [
            Paragraph("<b>Diagnostic Status</b>", styles['TableCell']),
            Paragraph("Shows whether your plant is healthy (<b>Healthy Plant Foliage</b>) or affected by a disease (<b>Condition Identified</b>). No confusing mathematical probabilities or raw numbers.", styles['TableCell'])
        ],
        [
            Paragraph("<b>Plant Name & Pathogen</b>", styles['TableCell']),
            Paragraph("Displays the everyday plant name (e.g. <i>Tomato — Early Blight</i>) alongside its scientific taxon (e.g. <i>Alternaria solani</i>) so you can consult agricultural supply shops.", styles['TableCell'])
        ],
        [
            Paragraph("<b>Plain-English Description</b>", styles['TableCell']),
            Paragraph("Explains how the condition affects the leaves, stems, and fruits, and what weather or moisture conditions triggered it.", styles['TableCell'])
        ],
        [
            Paragraph("<b>Integrated Pest Management (IPM) Tabs</b>", styles['TableCell']),
            Paragraph("Five structured practical tabs giving you complete crop care instructions (detailed below).", styles['TableCell'])
        ],
        [
            Paragraph("<b>Save to History Button</b>", styles['TableCell']),
            Paragraph("Saves this scan to your personal history log so you can review it later or compare with future weeks.", styles['TableCell'])
        ],
        [
            Paragraph("<b>Print Official Report Button</b>", styles['TableCell']),
            Paragraph("Opens a clean, printable PDF-ready summary complete with scout notes, treatment steps, and agronomist signature line.", styles['TableCell'])
        ],
    ]
    t_res = Table(result_elements, colWidths=[130, 374])
    t_res.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), primary_color),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, bg_light]),
        ('GRID', (0, 0), (-1, -1), 0.5, border_color),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('LEFTPADDING', (0, 0), (-1, -1), 7),
        ('RIGHTPADDING', (0, 0), (-1, -1), 7),
    ]))
    story.append(t_res)
    story.append(Spacer(1, 6))

    # The 5 IPM Tabs
    story.append(Paragraph("<b>The 5 Integrated Care & Management Tabs:</b>", styles['SubSectionHeader']))
    story.append(Paragraph("1. <b>Visible Symptoms:</b> Exactly what signs to look for on leaves, stems, flowers, and fruit to confirm the diagnosis in the field.", styles['ManualBullet']))
    story.append(Paragraph("2. <b>Biological & Organic Control:</b> Safe, eco-friendly treatments (beneficial predator insects, neem oil, bio-fungicides like <i>Bacillus subtilis</i>) suitable for organic farming and backyard gardens.", styles['ManualBullet']))
    story.append(Paragraph("3. <b>Chemical Treatments:</b> Approved active ingredients (e.g. Copper Hydroxide, Chlorothalonil, Azoxystrobin), fungicide class codes, application timing, and pre-harvest safety intervals.", styles['ManualBullet']))
    story.append(Paragraph("4. <b>Cultural & Sanitation Hygiene:</b> How to prune infected leaves, sterilize tools with 70% alcohol, switch from overhead sprinklers to drip irrigation, and manage plant spacing.", styles['ManualBullet']))
    story.append(Paragraph("5. <b>Prevention Protocols:</b> Long-term strategies including crop rotation (never plant tomatoes where potatoes grew last year), resistant seed varieties, and clean soil solarization.", styles['ManualBullet']))
    story.append(Spacer(1, 10))

    # =========================================================================
    # SECTION 5: HEALTH LIBRARY (PLANT ENCYCLOPEDIA)
    # =========================================================================
    story.append(Paragraph("5. The Health Library (Crop Encyclopedia)", styles['SectionHeader']))
    story.append(HRFlowable(width="100%", thickness=0.8, color=primary_color, spaceAfter=6))
    story.append(Paragraph(
        "The Health Library is your searchable field manual covering all 17 plant health categories. "
        "You can explore diseases before they appear on your farm:", styles['ManualBody']
    ))
    story.append(Paragraph("• <b>Live Search Bar:</b> Type any symptom, crop, or disease (e.g. 'rust', 'yellow spots', 'curling', 'blight') to filter conditions in real time.", styles['ManualBullet']))
    story.append(Paragraph("• <b>Crop Badges:</b> Filter quickly by <b>Tomato (10 conditions)</b>, <b>Corn (4 conditions)</b>, or <b>Potato (3 conditions)</b>.", styles['ManualBullet']))
    story.append(Paragraph("• <b>Severity Badges:</b> Every card clearly indicates the threat level:", styles['ManualBullet']))
    story.append(Paragraph("&nbsp;&nbsp;&nbsp;&nbsp;🟢 <b>Healthy:</b> Normal, vigorous plant foliage.<br/>"
                           "&nbsp;&nbsp;&nbsp;&nbsp;🟡 <b>Moderate:</b> Slow-spreading condition manageable with organic sprays.<br/>"
                           "&nbsp;&nbsp;&nbsp;&nbsp;🟠 <b>High:</b> Active foliar infection requiring prompt treatment.<br/>"
                           "&nbsp;&nbsp;&nbsp;&nbsp;🔴 <b>Critical:</b> Rapidly spreading blight or virus that can destroy an entire field within days if unaddressed.", styles['ManualBody']))
    story.append(Spacer(1, 6))

    # All 17 categories table
    story.append(Paragraph("<b>Complete List of Supported Diseases & Foliage States:</b>", styles['SubSectionHeader']))
    lib_summary = [
        [Paragraph("Crop", styles['TableHead']), Paragraph("Condition Name", styles['TableHead']), Paragraph("Key Visible Signs", styles['TableHead'])],
        [Paragraph("🌽 <b>Corn</b>", styles['TableCell']), Paragraph("Common Rust", styles['TableCell']), Paragraph("Golden-brown to cinnamon powdery pustules on both leaf sides.", styles['TableCell'])],
        [Paragraph("🌽 <b>Corn</b>", styles['TableCell']), Paragraph("Northern Leaf Blight", styles['TableCell']), Paragraph("Long elliptical, cigar-shaped grayish-green lesions.", styles['TableCell'])],
        [Paragraph("🌽 <b>Corn</b>", styles['TableCell']), Paragraph("Cercospora Leaf Spot", styles['TableCell']), Paragraph("Narrow rectangular tan spots restricted between leaf veins.", styles['TableCell'])],
        [Paragraph("🌽 <b>Corn</b>", styles['TableCell']), Paragraph("Healthy Corn", styles['TableCell']), Paragraph("Vibrant green foliage, clean veins, zero pustules.", styles['TableCell'])],
        [Paragraph("🥔 <b>Potato</b>", styles['TableCell']), Paragraph("Early Blight", styles['TableCell']), Paragraph("Dark brown concentric target rings starting on older bottom leaves.", styles['TableCell'])],
        [Paragraph("🥔 <b>Potato</b>", styles['TableCell']), Paragraph("Late Blight", styles['TableCell']), Paragraph("Water-soaked dark lesions with pale green borders; rapid decay.", styles['TableCell'])],
        [Paragraph("🥔 <b>Potato</b>", styles['TableCell']), Paragraph("Healthy Potato", styles['TableCell']), Paragraph("Uniform emerald leaves, robust stems, no blemishes.", styles['TableCell'])],
        [Paragraph("🍅 <b>Tomato</b>", styles['TableCell']), Paragraph("Bacterial Spot", styles['TableCell']), Paragraph("Small dark brown water-soaked circular specks with yellow halos.", styles['TableCell'])],
        [Paragraph("🍅 <b>Tomato</b>", styles['TableCell']), Paragraph("Early Blight", styles['TableCell']), Paragraph("Target-board concentric lesions causing yellowing and leaf drop.", styles['TableCell'])],
        [Paragraph("🍅 <b>Tomato</b>", styles['TableCell']), Paragraph("Late Blight", styles['TableCell']), Paragraph("Large greasy brown lesions with white fuzzy mold under damp conditions.", styles['TableCell'])],
        [Paragraph("🍅 <b>Tomato</b>", styles['TableCell']), Paragraph("Leaf Mold", styles['TableCell']), Paragraph("Pale yellow spots on leaf tops; olive-green velvety mold on undersides.", styles['TableCell'])],
        [Paragraph("🍅 <b>Tomato</b>", styles['TableCell']), Paragraph("Septoria Leaf Spot", styles['TableCell']), Paragraph("Numerous tiny circular spots with dark margins and light gray centers.", styles['TableCell'])],
        [Paragraph("🍅 <b>Tomato</b>", styles['TableCell']), Paragraph("Spider Mites", styles['TableCell']), Paragraph("Fine white speckling/stippling with delicate webbing under foliage.", styles['TableCell'])],
        [Paragraph("🍅 <b>Tomato</b>", styles['TableCell']), Paragraph("Target Spot", styles['TableCell']), Paragraph("Brown pinpoint lesions expanding into concentric zoned rings.", styles['TableCell'])],
        [Paragraph("🍅 <b>Tomato</b>", styles['TableCell']), Paragraph("Yellow Leaf Curl (TYLCV)", styles['TableCell']), Paragraph("Severe upward leaf cupping, stunted bushy stems, flower drop.", styles['TableCell'])],
        [Paragraph("🍅 <b>Tomato</b>", styles['TableCell']), Paragraph("Mosaic Virus", styles['TableCell']), Paragraph("Mottled light and dark green mosaic patterns, distorted blistered leaves.", styles['TableCell'])],
        [Paragraph("🍅 <b>Tomato</b>", styles['TableCell']), Paragraph("Healthy Tomato", styles['TableCell']), Paragraph("Crisp green compound leaflets, vigorous growth, zero lesions.", styles['TableCell'])],
    ]
    t_lib = Table(lib_summary, colWidths=[80, 150, 274])
    t_lib.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), dark_navy),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, bg_light]),
        ('GRID', (0, 0), (-1, -1), 0.5, border_color),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 2.5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2.5),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(t_lib)
    story.append(Spacer(1, 10))

    # =========================================================================
    # SECTION 6: FIELD ASSESSMENT & SCOUTING TOOL
    # =========================================================================
    story.append(Paragraph("6. Field Assessment (Farm Scouting Checklist)", styles['SectionHeader']))
    story.append(HRFlowable(width="100%", thickness=0.8, color=primary_color, spaceAfter=6))
    story.append(Paragraph(
        "For farmers and agricultural scouts managing commercial acreage, individual leaf scans are often part of a wider field inspection. "
        "The <b>Field Assessment</b> tool allows you to log an entire field survey:", styles['ManualBody']
    ))
    story.append(Paragraph("• <b>Crop & Growth Stage:</b> Choose whether your crop is in <i>Seedling</i>, <i>Vegetative</i>, <i>Flowering</i>, <i>Fruiting</i>, or <i>Maturity</i> stage.", styles['ManualBullet']))
    story.append(Paragraph("• <b>Affected Canopy Coverage:</b> Move the visual slider to estimate what percentage of the crop canopy is showing symptoms (e.g. 5% isolated vs 40% widespread).", styles['ManualBullet']))
    story.append(Paragraph("• <b>Insect Pests Checklist:</b> Check off any insects spotted in the field (Aphids, Whiteflies, Colorado Potato Beetles, Spider Mites, Cutworms).", styles['ManualBullet']))
    story.append(Paragraph("• <b>Optional Leaf Image Scan:</b> Attach a photo to automatically link neural leaf identification to the field log.", styles['ManualBullet']))
    story.append(Paragraph("• <b>Instant Field Action Plan:</b> Generates customized agronomic advice tailored specifically to the crop's current growth stage (for example: avoiding harsh chemical sprays during flowering to protect honeybee pollinators).", styles['ManualBullet']))
    story.append(Spacer(1, 10))

    # =========================================================================
    # SECTION 7: SCAN HISTORY & PRIVACY
    # =========================================================================
    story.append(Paragraph("7. Scan History & Data Privacy", styles['SectionHeader']))
    story.append(HRFlowable(width="100%", thickness=0.8, color=primary_color, spaceAfter=6))
    story.append(Paragraph(
        "AgroLeaf AI includes a private, automatic logbook that saves your scans directly on your device:", styles['ManualBody']
    ))
    story.append(Paragraph("• <b>Re-Inspect Past Scans:</b> Tap any scan card in your History to reopen the full diagnosis, re-read IPM treatment instructions, or review symptoms.", styles['ManualBullet']))
    story.append(Paragraph("• <b>Search Past Records:</b> Use the search bar to locate scans by crop name, disease, or date.", styles['ManualBullet']))
    story.append(Paragraph("• <b>Delete Whenever Desired:</b> Tap the red trash can icon to remove individual scans, or clear the logbook anytime.", styles['ManualBullet']))
    story.append(Paragraph("• <b>100% On-Device Privacy:</b> Your photos and history are stored directly inside your own web browser storage. No accounts, passwords, or personal farm locations are uploaded to third-party databases.", styles['ManualBullet']))
    story.append(Spacer(1, 10))

    # =========================================================================
    # SECTION 8: FAQ & TROUBLESHOOTING
    # =========================================================================
    story.append(PageBreak())
    story.append(Paragraph("8. Frequently Asked Questions (FAQ)", styles['SectionHeader']))
    story.append(HRFlowable(width="100%", thickness=0.8, color=primary_color, spaceAfter=6))

    faqs = [
        ("Q: Does AgroLeaf work when internet connection is weak or offline?",
         "A: Yes! When using the default Browser engine, the AI neural network runs directly inside your web browser on your phone or laptop using WebAssembly. Once the page is loaded, it diagnoses leaves in under 100 milliseconds without sending photos over slow mobile networks."),
        
        ("Q: What should I do if the scanner says 'Needs Clearer Photo'?",
         "A: This happens if the photo is blurry, too dark, or taken too far away. Take a closer, steady photo in bright natural daylight, making sure the leaf fills the camera view and the diseased spots are sharp."),
        
        ("Q: Can I use AgroLeaf on non-leaf plant parts like stems or fruit?",
         "A: AgroLeaf is specifically calibrated for plant leaves and foliage. Leaf symptoms are typically the earliest warning signs of infection. If stems or fruits show spots, look closely at adjacent leaves and photograph them for the most reliable diagnosis."),
        
        ("Q: Are the chemical spray recommendations safe to follow?",
         "A: AgroLeaf provides evidence-based Integrated Pest Management (IPM) guidelines. However, pesticide regulations, brand names, and application rates differ by country and province. Always verify with the official chemical label on your product and consult your local agricultural extension service."),
        
        ("Q: Who developed AgroLeaf AI?",
         "A: AgroLeaf AI was conceptualized, designed, and engineered by NanStack (www.nanstack.tech) to empower farmers, agricultural scouts, and home growers with modern, accessible artificial intelligence tools.")
    ]

    for q, a in faqs:
        f_table = Table(
            [[Paragraph(f"<b>{q}</b>", styles['BoxTextBold'])], [Paragraph(a, styles['BoxText'])]],
            colWidths=[504]
        )
        f_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), bg_light),
            ('BOX', (0, 0), (-1, -1), 0.5, border_color),
            ('TOPPADDING', (0, 0), (-1, -1), 3),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
            ('LEFTPADDING', (0, 0), (-1, -1), 7),
            ('RIGHTPADDING', (0, 0), (-1, -1), 7),
        ]))
        story.append(f_table)
        story.append(Spacer(1, 4))

    story.append(Spacer(1, 8))

    # NanStack Closing Sign-off
    closing_box = Table(
        [
            [
                Paragraph("<b>AgroLeaf AI — Smart Crop Protection</b>", ParagraphStyle('SignTitle', fontName='Helvetica-Bold', fontSize=9.5, textColor=dark_navy)),
                Paragraph("<b>Engineering & Support:</b> <font color='#0077b6'><u>www.nanstack.tech</u></font>", ParagraphStyle('SignRight', fontName='Helvetica', fontSize=8.5, textColor=azure_blue, alignment=2))
            ],
            [
                Paragraph(
                    "Empowering sustainable agriculture with reliable, on-device artificial intelligence. "
                    "Protecting harvests, reducing crop losses, and promoting evidence-based crop care.",
                    ParagraphStyle('SignBody', fontName='Helvetica', fontSize=8, leading=11, textColor=text_muted)
                ),
                Paragraph("Version 1.0 (2026 Edition)", ParagraphStyle('SignVer', fontName='Helvetica', fontSize=8, textColor=text_muted, alignment=2))
            ]
        ],
        colWidths=[330, 174]
    )
    closing_box.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor("#f1f5f9")),
        ('BOX', (0, 0), (-1, -1), 1, colors.HexColor("#cbd5e1")),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('SPAN', (0, 1), (0, 1)),
    ]))
    story.append(closing_box)

    # Build PDF
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"User manual PDF generated successfully at: {pdf_path}")
    return pdf_path

if __name__ == "__main__":
    create_user_manual()
