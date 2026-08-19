import { useEffect, useRef, useState } from 'react'
import './Communication.css'

function Communication({ onBack }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const recognitionRef = useRef(null)

  const [started, setStarted] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [interimTranscript, setInterimTranscript] = useState('')
  const [cameraError, setCameraError] = useState('')
  const [speechSupported, setSpeechSupported] = useState(true)

  const [suggestion, setSuggestion] = useState('')
  const [analysisMessage, setAnalysisMessage] = useState('')

  // Check speech recognition support
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setSpeechSupported(false)
    }

    return () => {
      stopSpeech()
      stopCamera()
    }
  }, [])

  // =========================
  // CAMERA + MICROPHONE
  // =========================

  async function startCamera() {
    try {
      setCameraError('')

      const stream =
        await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        })

      streamRef.current = stream

      setStarted(true)

      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream

          videoRef.current
            .play()
            .catch((error) => {
              console.log('Video play error:', error)
            })
        }
      }, 100)

    } catch (error) {
      console.error('Camera error:', error)

      setCameraError(
        'Unable to access camera or microphone. Please allow permission in your browser.'
      )

      setStarted(false)
    }
  }

  // =========================
  // SPEECH RECOGNITION
  // =========================

  function startSpeech() {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setSpeechSupported(false)
      return
    }

    const recognition = new SpeechRecognition()

    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'en-US'

    recognition.onresult = (event) => {
      let finalText = ''
      let temporaryText = ''

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        const text =
          event.results[i][0].transcript

        if (event.results[i].isFinal) {
          finalText += text + ' '
        } else {
          temporaryText += text
        }
      }

      if (finalText) {
        setTranscript((previous) =>
          previous + finalText
        )
      }

      setInterimTranscript(temporaryText)
    }

    recognition.onerror = (event) => {
      console.log(
        'Speech recognition error:',
        event.error
      )
    }

    recognition.onend = () => {
      if (started) {
        try {
          recognition.start()
        } catch {
          // Ignore duplicate start errors
        }
      }
    }

    recognitionRef.current = recognition

    try {
      recognition.start()
    } catch {
      // Ignore duplicate start errors
    }
  }

  function stopSpeech() {
    if (recognitionRef.current) {
      recognitionRef.current.onend = null
      recognitionRef.current.stop()
      recognitionRef.current = null
    }
  }

  // =========================
  // STOP CAMERA
  // =========================

  function stopCamera() {
    if (streamRef.current) {
      streamRef.current
        .getTracks()
        .forEach((track) => track.stop())

      streamRef.current = null
    }
  }

  // =========================
  // SENTENCE ANALYSIS
  // =========================

  function analyzeSentence(text) {
    const sentence = text.trim()

    if (!sentence) {
      setSuggestion('')
      setAnalysisMessage(
        'Speak a sentence first to receive feedback.'
      )
      return
    }

    const lowerText = sentence.toLowerCase()

    // JOB
    if (
      lowerText.includes('i want job') ||
      lowerText.includes('i want a job') ||
      lowerText.includes('want job')
    ) {
      setSuggestion(
        'I am interested in pursuing a career in this field.'
      )

      setAnalysisMessage(
        'This sounds more professional and clearly communicates your career interest.'
      )

      return
    }

    // GOOD AT
    if (
      lowerText.includes('i am good in') ||
      lowerText.includes('i am good at') ||
      lowerText.includes('i am very good at')
    ) {
      setSuggestion(
        'I have strong skills in this area and can apply them effectively.'
      )

      setAnalysisMessage(
        'Instead of simply saying you are good at something, describe your ability confidently.'
      )

      return
    }

    // PROGRAMMING
    if (
      lowerText.includes('i know') &&
      lowerText.includes('programming')
    ) {
      setSuggestion(
        'I have experience working with multiple programming languages.'
      )

      setAnalysisMessage(
        'Describing your experience sounds more professional than simply saying you know something.'
      )

      return
    }

    // THINK / MAYBE
    if (
      lowerText.includes('i think') ||
      lowerText.includes('maybe')
    ) {
      const improved = sentence
        .replace(/i think/gi, '')
        .replace(/maybe/gi, '')
        .trim()

      setSuggestion(
        improved.charAt(0).toUpperCase() +
        improved.slice(1)
      )

      setAnalysisMessage(
        'When you are confident about your point, removing uncertain phrases can make your communication stronger.'
      )

      return
    }

    // VERY GOOD
    if (lowerText.includes('very good')) {
      const improved = sentence.replace(
        /very good/gi,
        'excellent'
      )

      setSuggestion(improved)

      setAnalysisMessage(
        'Using precise vocabulary can make your communication more impactful.'
      )

      return
    }

    // VERY NICE
    if (lowerText.includes('very nice')) {
      const improved = sentence.replace(
        /very nice/gi,
        'valuable'
      )

      setSuggestion(improved)

      setAnalysisMessage(
        'More specific vocabulary can make your message clearer and more professional.'
      )

      return
    }

    // VERY IMPORTANT
    if (lowerText.includes('very important')) {
      const improved = sentence.replace(
        /very important/gi,
        'essential'
      )

      setSuggestion(improved)

      setAnalysisMessage(
        'Using stronger and more precise words can improve professional communication.'
      )

      return
    }

    // DEFAULT
    setSuggestion(
      'Your sentence is understandable. Try making it more specific, concise and confident.'
    )

    setAnalysisMessage(
      'Focus on clear structure, professional vocabulary and confident language.'
    )
  }

  // =========================
  // START PRACTICE
  // =========================

  async function startPractice() {
    setTranscript('')
    setInterimTranscript('')
    setSuggestion('')
    setAnalysisMessage('')

    await startCamera()

    setTimeout(() => {
      startSpeech()
    }, 700)
  }

  // =========================
  // STOP PRACTICE
  // =========================

  function stopPractice() {
    setStarted(false)

    stopSpeech()
    stopCamera()

    setInterimTranscript('')

    // Analyze what user said
    analyzeSentence(transcript)
  }

  // =========================
  // BACK
  // =========================

  function handleBack() {
    stopPractice()
    onBack()
  }

  return (
    <div className="communication-page">

      {/* NAVBAR */}

      <nav className="communication-navbar">

        <div className="communication-logo">
          Skill<span>Sense</span>
        </div>

        <button
          className="communication-back"
          onClick={handleBack}
        >
          ← Dashboard
        </button>

      </nav>


      {/* MAIN */}

      <main className="communication-container">

        {/* HEADING */}

        <div className="communication-heading">

          <div className="communication-badge">
            AI COMMUNICATION ANALYSIS
          </div>

          <h1>
            Improve the way
            <br />
            <span>you communicate.</span>
          </h1>

          <p>
            Speak naturally while SkillSense analyzes
            your communication and suggests better ways
            to frame your sentences.
          </p>

        </div>


        {/* CAMERA + ANALYSIS */}

        <section className="communication-grid">

          {/* CAMERA */}

          <div className="camera-card">

            <div className="camera-header">

              <div className="camera-title">

                <span
                  className={
                    started
                      ? 'camera-status listening'
                      : 'camera-status'
                  }
                ></span>

                Camera & Microphone

              </div>

              <span className="camera-ready">

                {started
                  ? 'LIVE'
                  : 'READY'}

              </span>

            </div>


            {/* CAMERA AREA */}

            <div className="camera-area">

              {started ? (

                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  className="camera-video"
                />

              ) : (

                <div className="camera-placeholder">

                  <div className="camera-icon">
                    ◉
                  </div>

                  <h2>
                    Ready to practice?
                  </h2>

                  <p>
                    Your camera and microphone will
                    be used during this practice session.
                  </p>

                </div>

              )}

            </div>


            {/* CAMERA ERROR */}

            {cameraError && (

              <div className="camera-error">
                {cameraError}
              </div>

            )}


            {/* SPEECH ERROR */}

            {!speechSupported && (

              <div className="camera-error">
                Speech recognition is not supported
                in this browser. Please use Google Chrome.
              </div>

            )}


            {/* BUTTON */}

            <button
              className="start-practice"
              onClick={
                started
                  ? stopPractice
                  : startPractice
              }
            >

              {started
                ? '■ Stop Practice'
                : '● Start Practice →'}

            </button>

          </div>


          {/* ANALYSIS */}

          <div className="communication-score-card">

            {/* TRANSCRIPT */}

            <div className="score-card-heading">

              <span>
                SPEECH TRANSCRIPT
              </span>

              <small>
                {started
                  ? 'LISTENING'
                  : 'WAITING'}
              </small>

            </div>


            <div className="transcript-box">

              {transcript ||
              interimTranscript ? (

                <p>

                  {transcript}

                  <span className="interim">
                    {interimTranscript}
                  </span>

                </p>

              ) : (

                <p className="transcript-placeholder">
                  Your spoken words will appear here...
                </p>

              )}

            </div>


            <div className="score-divider"></div>


            {/* SCORE */}

            <div className="score-card-heading">

              <span>
                COMMUNICATION SCORE
              </span>

              <small>
                PROTOTYPE
              </small>

            </div>


            <div className="big-score">

              80

              <span>
                /100
              </span>

            </div>


            {/* EYE CONTACT */}

            <div className="analysis-item">

              <div className="analysis-item-top">

                <span>
                  Eye Contact
                </span>

                <strong>
                  82%
                </strong>

              </div>

              <div className="analysis-progress">

                <div
                  style={{
                    width: '82%',
                  }}
                ></div>

              </div>

            </div>


            {/* CONFIDENCE */}

            <div className="analysis-item">

              <div className="analysis-item-top">

                <span>
                  Confidence
                </span>

                <strong>
                  76%
                </strong>

              </div>

              <div className="analysis-progress">

                <div
                  style={{
                    width: '76%',
                  }}
                ></div>

              </div>

            </div>


            {/* CLARITY */}

            <div className="analysis-item">

              <div className="analysis-item-top">

                <span>
                  Speaking Clarity
                </span>

                <strong>
                  84%
                </strong>

              </div>

              <div className="analysis-progress">

                <div
                  style={{
                    width: '84%',
                  }}
                ></div>

              </div>

            </div>


            {/* EXPRESSION */}

            <div className="analysis-item">

              <div className="analysis-item-top">

                <span>
                  Facial Expression
                </span>

                <strong>
                  79%
                </strong>

              </div>

              <div className="analysis-progress">

                <div
                  style={{
                    width: '79%',
                  }}
                ></div>

              </div>

            </div>

          </div>

        </section>


        {/* LIVE SPEECH */}

        <section className="spoken-section">

          <div className="spoken-header">

            <div>

              <span>
                LIVE SPEECH
              </span>

              <h2>
                What you're saying
              </h2>

            </div>

            {started && (

              <div className="listening-indicator">

                <span></span>

                Listening...

              </div>

            )}

          </div>


          <div className="spoken-text">

            {transcript ||
            interimTranscript ? (

              <>

                <span>
                  {transcript}
                </span>

                <span className="interim-large">
                  {interimTranscript}
                </span>

              </>

            ) : (

              <span className="spoken-placeholder">
                Click "Start Practice" and start speaking.
              </span>

            )}

          </div>

        </section>


        {/* BETTER WORD FRAMING */}

        <section className="framing-section">

          <div className="framing-header">

            <span>
              SKILLSENSE SUGGESTION
            </span>

            <h2>
              Better Word Framing
            </h2>

          </div>


          {suggestion ? (

            <div className="framing-result">

              {/* ORIGINAL */}

              <div className="original-sentence">

                <span>
                  YOUR SENTENCE
                </span>

                <p>
                  "{transcript.trim()}"
                </p>

              </div>


              <div className="arrow">
                ↓
              </div>


              {/* BETTER */}

              <div className="better-sentence">

                <span>
                  BETTER FRAMING
                </span>

                <p>
                  "{suggestion}"
                </p>

              </div>


              {/* EXPLANATION */}

              <div className="framing-explanation">

                <strong>
                  Why improve it?
                </strong>

                <p>
                  {analysisMessage}
                </p>

              </div>

            </div>

          ) : (

            <div className="framing-empty">

              Start speaking and click
              <strong> Stop Practice </strong>
              to receive a better word-framing suggestion.

            </div>

          )}

        </section>


        {/* AI FEEDBACK */}

        <section className="feedback-section">

          <div className="feedback-heading">

            <span>
              AI FEEDBACK
            </span>

            <h2>
              What you can improve
            </h2>

          </div>


          <div className="feedback-grid">


            <div className="feedback-card">

              <div className="feedback-icon">
                ↗
              </div>

              <div>

                <h3>
                  Improve Eye Contact
                </h3>

                <p>
                  Try looking directly at the camera
                  while speaking to appear more confident.
                </p>

              </div>

            </div>


            <div className="feedback-card">

              <div className="feedback-icon">
                ◉
              </div>

              <div>

                <h3>
                  Speak With Confidence
                </h3>

                <p>
                  Maintain a steady speaking pace and
                  avoid unnecessary pauses.
                </p>

              </div>

            </div>


            <div className="feedback-card">

              <div className="feedback-icon">
                ✓
              </div>

              <div>

                <h3>
                  Good Speaking Clarity
                </h3>

                <p>
                  Your speech clarity is strong.
                  Continue practicing to maintain this level.
                </p>

              </div>

            </div>

          </div>

        </section>

      </main>

    </div>
  )
}

export default Communication